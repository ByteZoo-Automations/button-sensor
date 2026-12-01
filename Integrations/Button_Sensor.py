from zigpy.zcl.clusters.general import BinaryInput
from zha.application import EntityType
from zhaquirks.builder import QuirkBuilder
from zhaquirks.builder.metadata import ReportingConfig

# ZHA quirk (v2) for the Button Sensor Zigbee Device

MANUFACTURER = "ByteZoo.com"
MODEL = "ButtonSensor"
BUTTON_ENDPOINTS = {"red": 1, "green": 2}
# The device reports every press and release itself; the reporting configuration binds the cluster and, where the stack
# allows it, asks for reports as well. The ESP Zigbee stack declares the Binary Input present value non-reportable, so the
# configure-reporting step fails harmlessly.
BUTTON_REPORTING = ReportingConfig(min_interval=0, max_interval=3600, reportable_change=1)

# Translation keys of the entities defined by this quirk
ENTITY_TRANSLATION_KEYS: set[str] = set()


def is_default_entity(entity) -> bool:
    """Return whether the entity is one of the generic ZHA entities (not defined by this quirk).

    prevent_default_entity_creation() also removes the entities this quirk adds on the same endpoint and cluster
    unless it is given this filter, which keeps every entity registered through entity_key().
    """
    return getattr(entity, "translation_key", None) not in ENTITY_TRANSLATION_KEYS


def entity_key(translation_key: str) -> str:
    """Register and return the translation key of an entity defined by this quirk."""
    ENTITY_TRANSLATION_KEYS.add(translation_key)
    return translation_key


builder = QuirkBuilder(MANUFACTURER, MODEL).friendly_name(model="Button Sensor", manufacturer=MANUFACTURER)

# Buttons: one Binary Input per button, on while the button is held down (replaces the generic ZHA Binary input sensors).
# The battery percentage and voltage come from the Power Configuration cluster on endpoint 1 through ZHA's standard
# battery sensors, so they need no entry here.
for colour, endpoint_id in BUTTON_ENDPOINTS.items():
    builder = builder.prevent_default_entity_creation(
        endpoint_id=endpoint_id, cluster_id=BinaryInput.cluster_id, function=is_default_entity
    ).binary_sensor(
        BinaryInput.AttributeDefs.present_value.name,
        BinaryInput.cluster_id,
        endpoint_id=endpoint_id,
        entity_type=EntityType.STANDARD,
        reporting_config=BUTTON_REPORTING,
        translation_key=entity_key(f"{colour}_button"),
        fallback_name=f"{colour.capitalize()} button",
    )
builder.add_to_registry()
