import { deviceEndpoints, binary, battery, identify, setupConfigureForBinding } from "zigbee-herdsman-converters/lib/modernExtend";

// Constants
const BUTTON_ICON = 'mdi:gesture-tap-button';
const endpointMapping = { red: 1, green: 2 };  // the endpoint names also suffix the properties

// The modern extends take no 'homeassistant' argument yet, so set the Home Assistant icon on the exposes themselves
const withIcon = (extend, icon) => {
    for (const expose of extend.exposes) {
        expose.withHomeAssistant({ icon: icon });
    }
    return extend;
};

// Buttons: one Binary Input per button (endpoint 1 red, endpoint 2 green); the present value is 1 while the button is held.
// The device reports every press and release itself, addressed to the coordinator, so no reporting is configured here
// (the ESP Zigbee stack declares the Binary Input present value non-reportable, and a failed configure-reporting step
// would abort the rest of the configure sequence); the binding below keeps the standard delivery path open as well.
const buttons = ['red', 'green'].map((colour) => withIcon(binary({
    name: 'button',
    cluster: 'genBinaryInput',
    attribute: 'presentValue',
    valueOn: ['ON', 1],
    valueOff: ['OFF', 0],
    label: 'Button',
    description: `${colour.charAt(0).toUpperCase() + colour.slice(1)} button: ON while it is held down`,
    endpointName: colour,
    access: 'STATE_GET',
    reporting: false,
}), BUTTON_ICON));

// Battery: percentage and voltage from the Power Configuration cluster (endpoint 1), reported by the device every 4 hours
// and whenever it joins; below 3.3 V the device reports 0 %.
const batteryState = battery({
    voltage: true,
    voltageReporting: false,
    percentageReporting: false,
});

// Bind the button and battery clusters, so that reports the device sends through its bindings reach Zigbee2MQTT too
const bindings = {
    configure: [
        setupConfigureForBinding('genBinaryInput', 'input', ['red', 'green']),
        setupConfigureForBinding('genPowerCfg', 'input', ['red']),
    ],
    isModernExtend: true,
};

// Zigbee2MQTT names a Home Assistant entity "<label> <endpoint name>"; give the buttons their manual names
const haEntityOverrides = {
    'Button red': { name: 'Red button' },
    'Button green': { name: 'Green button' },
};
const overrideHaDiscoveryPayload = (payload) => {
    const override = typeof payload.name === 'string' ? haEntityOverrides[payload.name] : undefined;
    if (override) {
        Object.assign(payload, override);
    }
};

// Default Export
export default {
    zigbeeModel: ["ButtonSensor"],
    model: "ButtonSensor",
    vendor: "ByteZoo.com",
    description: "Button Sensor Zigbee Device",
    meta: {
        overrideHaDiscoveryPayload: overrideHaDiscoveryPayload,
    },
    extend: [
        deviceEndpoints({ endpoints: endpointMapping, multiEndpointSkip: ['battery', 'voltage'] }),
        ...buttons,
        batteryState,
        identify({ isSleepy: true }),   // tells Zigbee2MQTT that the device must be woken (button press) before it can identify
        bindings,
    ],
};
