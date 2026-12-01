# Button Sensor Zigbee Device User Manual

The Button Sensor is a battery-powered handheld Zigbee remote with two buttons, one red and one green; each press and release reaches the coordinator, and a light beside the button confirms that it has arrived.

> [!NOTE]
> The files that this manual refers to are in the [Parts](./Parts), [Gerbers](./Gerbers), [Guides](./Guides), [Binaries](./Binaries) and [Integrations](./Integrations) folders of this repository. To download them all, select `Code` and then `Download ZIP` on the [repository page](https://github.com/ByteZoo-Automations/button-sensor).

> [!WARNING]
> The Button Sensor is a do-it-yourself design. The assembled device has not been tested or certified against any safety, radio or other regulatory standard. It is not a safety device and not an emergency call system: a press reaches your smart home only while the device is in range, its battery is charged and the Zigbee network, the coordinator and the smart home software are running, so do not rely on it alone to call for help. The case is not waterproof: keep the device out of rain and standing water. The device contains a lithium polymer battery, which can overheat or catch fire when it is damaged, short-circuited or connected with reversed polarity; do not use a swollen or damaged cell. Build and use it at your own risk.

## Bill of Materials

The Button Sensor Zigbee Device consists of the following parts:

* 1x: Seeed Studio XIAO ESP32-C6 (without pin headers, it is soldered flat onto the PCB using its castellated edge pads)
  * [Seeed Studio XIAO ESP32-C6](https://www.seeedstudio.com/Seeed-Studio-XIAO-ESP32C6-p-5884.html)
  * [Seeed Studio XIAO ESP32-C6 (Amazon)](https://www.amazon.com/dp/B0DJ6N55FX)
* 2x: Sealed Tactile Switch, 3.5 N, 1 mm Travel (MEC Multimec 5G, 10 x 10 mm, IP67, Through-Hole)
  * [5GTH935](https://www.digikey.com/en/products/detail/mec-switches/5GTH935/2411559)
* 2x: Sealed Tactile Switch, 2.0 N, 1 mm Travel (MEC Multimec 5G, 10 x 10 mm, IP67, Through-Hole) - Alternative in place of the 5GTH935 for a lighter press
  * [5GTH920](https://www.digikey.com/en/products/detail/mec-switches/5GTH920/2411558)
* 2x: Sealed Tactile Switch, 6.5 N, 1 mm Travel (MEC Multimec 5G, 10 x 10 mm, IP67, Through-Hole) - Alternative in place of the 5GTH935 for a firmer press
  * [5GTH965](https://www.digikey.com/en/products/detail/mec-switches/5GTH965/2411560)
* 1x: Switch Cap, Round, Red (MEC 1DS08, 9.6 mm diameter, snaps onto the Multimec 5G) - Red button
  * [1DS08](https://www.digikey.com/en/products/detail/mec-switches/1DS08/2411578)
* 1x: Switch Cap, Round, Green (MEC 1DS02, 9.6 mm diameter, snaps onto the Multimec 5G) - Green button
  * [1DS02](https://www.digikey.com/en/products/detail/mec-switches/1DS02/2411574)
* 1x: LED, Red (Lite-On LTST-C170KRKT, SMD, 0805) - Red button indicator
  * [LTST-C170KRKT](https://www.digikey.com/en/products/detail/liteon/LTST-C170KRKT/386779)
* 1x: LED, Green (Lite-On LTST-C170KGKT, SMD, 0805) - Green button indicator
  * [LTST-C170KGKT](https://www.digikey.com/en/products/detail/liteon/LTST-C170KGKT/386777)
* 2x: Light Pipe, 3 mm, Clear, Flush Press-Fit, 9.5 mm long (Bivar PLPC3-375; pressed into the cover above the LEDs, its lower end sits 0.5 mm above the LED)
  * [PLPC3-375](https://www.digikey.com/en/products/detail/bivar-inc/PLPC3-375/5721877)
* 2x: Thick Film Resistor 100kΩ 1% 1/8W (SMD, 0805)
  * [RC0805FR-07100KL](https://www.digikey.com/en/products/detail/yageo/RC0805FR-07100KL/730491)
* 2x: Thick Film Resistor 220Ω 1% 1/8W (SMD, 0805)
  * [RC0805FR-07220RL](https://www.digikey.com/en/products/detail/yageo/RC0805FR-07220RL/727741)
* 2x: Thick Film Resistor 1MΩ 1% 1/8W (SMD, 0805)
  * [RC0805FR-071ML](https://www.digikey.com/en/products/detail/yageo/RC0805FR-071ML/727445)
* 3x: Ceramic Capacitor 100nF 50V X7R (SMD, 0805)
  * [KEMET C0805C104K5RACTU](https://www.digikey.com/en/products/detail/kemet/C0805C104K5RACTU/411169)
* 1x: Aluminum Electrolytic Capacitor 100µF 16V (SMD, 6.3 x 5.8 mm)
  * [Panasonic EEE-FK1C101P](https://www.digikey.com/en/products/detail/panasonic-electronic-components/EEE-FK1C101P/701690)
* 1x: Battery Socket (JST PH, 2-Pin, 2.0 mm, Right Angle, Through-Hole)
  * [JST S2B-PH-K-S](https://www.digikey.com/en/products/detail/jst-sales-america-inc/S2B-PH-K-S/926626)
* 1x: LiPo Battery (3.7V, 500 mAh, with protection circuit and JST-PH 2.0 mm plug, 29 x 36 x 4.75 mm)
  * [Adafruit 1578](https://www.adafruit.com/product/1578)
  * [Adafruit 1578 (Digikey)](https://www.digikey.com/en/products/detail/adafruit-industries-llc/1578/5054539)
* 1x: USB-C cable (data cable, for charging the battery and flashing the device)
* 4x: Flathead Screw M2x16mm
  * [Flathead Screw Set](https://www.amazon.com/dp/B0CY986CCR)
* 1x: Double-Sided Foam Tape (about 1 mm thick, holds the battery in the case)
* 2x: 3D-Printed Parts
  * [Controller_Base.3mf](./Parts/Controller_Base.3mf)
  * [Controller_Cover.3mf](./Parts/Controller_Cover.3mf)
* 1x: Custom PCB
  * [Button_Sensor_Gerbers.zip](./Gerbers/Button_Sensor_Gerbers.zip)

Before assembling the device, make sure you have all the required parts, including the 3D-printed parts and the custom PCB.

> [!NOTE]
> The 3D-printed parts do not require any special print configuration (Print Settings: 0.20mm Balanced, Infill: 15%, Nozzle: 0.4mm, Material: PLA) and no supports: `Controller_Base.3mf` prints on its flat side and `Controller_Cover.3mf` upside down on its top face (the two short tubes inside the cover, which guide the light pipes and keep the two LEDs' light apart, print with it). For more information on ordering a custom PCB, see [Order Custom PCB](https://github.com/ByteZoo-Automations/guides/blob/main/Guides/Order%20Custom%20PCB.md). The board is 33 x 49 mm with four M2 mounting holes (2.2 mm), 3.5 mm in from each corner.

> [!WARNING]
> Check the battery plug's polarity before plugging it in: the red wire must reach the pin marked `+` next to J1. Packs from different sellers are wired both ways, and a reversed pack is not protected against by the XIAO.

## Assembly Instructions

Here are the device assembly instructions:

* Carrier Board: Solder each component onto the `Custom PCB` according to the [Button Sensor Assembly.pdf](./Guides/Button%20Sensor%20Assembly.pdf) diagram. The PCB components are:
  * R1, R2 Thick Film Resistors (100kΩ, 0805, marked `1003`): RC0805FR-07100KL
  * R3, R4 Thick Film Resistors (220Ω, 0805, marked `2200`): RC0805FR-07220RL
  * R5, R6 Thick Film Resistors (1MΩ, 0805, marked `1004`): RC0805FR-071ML
  * C1-C3 Ceramic Capacitors (100nF, 0805): C0805C104K5RACTU
  * C4 Aluminum Electrolytic Capacitor (100µF 16V): EEE-FK1C101P
  * J1 Battery Socket (JST PH, 2-Pin, Right Angle): S2B-PH-K-S
  * SW1 Tactile Switch (red cap): 5GTH935 with cap 1DS08
  * SW2 Tactile Switch (green cap): 5GTH935 with cap 1DS02
  * LED1 Red LED (0805): LTST-C170KRKT
  * LED2 Green LED (0805): LTST-C170KGKT
  * XIAO ESP32-C6

> [!NOTE]
> First, solder the eleven 0805 parts (R1-R6, C1-C3, LED1, LED2) onto the top side of the `Custom PCB`: tin one pad, slide the part in while the solder is molten, then solder the other end. The resistors carry their value code on top; the capacitors are unmarked; the two LEDs are polarized, their cathode end goes to the bar end of the silkscreen outline, toward the left edge of the board. Next, place the `XIAO ESP32-C6` flat on the top side with its USB-C connector over the top edge of the board and solder its 14 castellated edge pads (the PCB pads reach past the module edge and under its holes, so each joint can be soldered along the castellation or through the hole from the top). Then turn the board over and fill the two oval `BAT+` / `BAT-` slots under the module with solder from the bottom until it reaches the module's battery pads (the slots are plated through, so the solder wicks up to the module; keep the iron on the slot until the solder sinks in). Finally solder C4, J1 and the two switches, then snap the red cap onto SW1 and the green cap onto SW2.

* **Warning**: The following components require a specific orientation. Detailed instructions on how to position them on the board are provided in [Button Sensor Board Polarity.pdf](./Guides/Button%20Sensor%20Board%20Polarity.pdf).
  * C4 Electrolytic Capacitor (the bar on its top marks the negative side, which faces the bottom edge of the board; the `+` mark is next to the other pad)
  * XIAO ESP32-C6 (flat on the board, USB-C over the top edge, its D0 pad at the pad marked `D0`)
  * J1 Battery Socket (flat on the board, opening facing out over the bottom edge; pin 1 is at the `+` mark)
  * SW1 / SW2 Switches (the four legs fit in two orientations and both are correct; after soldering snap the red 1DS08 cap onto SW1 on the left and the green 1DS02 cap onto SW2 on the right)
  * LED1 / LED2 LEDs (the cathode end of each LED goes toward the left edge of the board, at the bar end of its silkscreen outline; red LED1 sits below SW1, green LED2 below SW2, between the switches and the battery socket)
  * Battery Plug (red lead on the `+` side of J1)

* Battery: The `Adafruit 1578` battery comes with its JST-PH plug attached. Hold the plug against J1 before pushing it in and confirm that the red lead is on the `+` side (the pin marked `+` on the board).

* Enclosure: Stick the battery to `Controller_Base.3mf` with the `Double-Sided Foam Tape`, between the four standoffs and with its leads toward the end of the base that extends beyond the standoffs (the cable channel). Route the leads along the channel, plug them into J1, and set the `Custom PCB` onto the standoffs with the USB-C connector at the opposite end. Press the two `PLPC3-375` light pipes into `Controller_Cover.3mf` from the outside, into the two small holes next to the button openings, until their heads sit flush in the shallow recess (the pipe body runs down the tube inside the cover). Put the cover over the board, with the two caps through its round openings, each light pipe above its LED and the USB-C connector in the end opening, and secure the cover and the board from below with four `Flathead Screw M2x16mm` screws through the base.

* Charge the battery by plugging the `USB-C cable` into the XIAO ESP32-C6 through the opening in the cover: a full charge takes about 5 hours at the XIAO's fixed 120 mA; the XIAO's charge LED is inside the case and not visible.

> [!NOTE]
> The device runs from the battery as soon as the plug is in; there is no power switch. For storage, unplug the battery and keep it at about half charge.

![Figure 1 (Device)](./Images/Device%20-%201.jpg)

![Figure 2 (Device)](./Images/Device%20-%202.jpg)

> [!NOTE]
> The photos show the previous revision of the board and the cover (Rev B), on which the two LEDs and their light pipes sit between the XIAO and the buttons. On the current Rev C board the buttons sit next to the XIAO and the LEDs beyond them, toward the battery socket, as the assembly diagram and the Board Polarity guide show.

## Device Software

* Flash Device Software: Flash the prebuilt firmware in the [Binaries](./Binaries) folder to the `XIAO ESP32-C6` with `esptool` (`pip install esptool`). Connect the XIAO to the computer with the `USB-C cable` and run the following command from inside the folder (on Windows the port is a `COM` port):

```
python -m esptool --chip esp32c6 --port /dev/ttyACM0 --baud 460800 --before default-reset --after hard-reset write-flash @flash_args
```

> [!NOTE]
> If esptool cannot connect, hold the XIAO's `BOOT` button while plugging in the cable, then run the command again. The XIAO ESP32-C6 can be flashed before or after it is soldered to the Carrier Board.

* Zigbee2MQTT: Use the [Button_Sensor.mjs](./Integrations/Button_Sensor.mjs) external converter in Zigbee2MQTT. Copy the file into the `external_converters` folder next to the Zigbee2MQTT `configuration.yaml` (create the folder if it does not exist), restart Zigbee2MQTT, and then pair the device. Zigbee2MQTT 2.11.0 and later loads external converters only when `enable_external_js` is set to `true` in the `advanced` section of `configuration.yaml`; new installations have it disabled.

* Home Assistant (ZHA): Use the [Button_Sensor.py](./Integrations/Button_Sensor.py) quirk (quirks v2) in the Zigbee Home Automation integration. Copy the file into the custom quirks folder set with `custom_quirks_path` in the `zha` section of `configuration.yaml`, restart Home Assistant, and then pair the device. The quirk is not needed when the device is connected through Zigbee2MQTT.

> [!NOTE]
> With a Texas Instruments (Z-Stack) coordinator in ZHA, such as the SONOFF ZBDongle-P, pair the device through a Zigbee router (an always-powered device such as a smart plug) and not directly with the coordinator: open the router's device page in Home Assistant and select `Add devices via this device`. Paired directly with such a coordinator, ZHA can drop the sleeping device from the coordinator's child table, after which the coordinator stops responding and ZHA reloads (seen with Home Assistant 2026.11; see [zigpy-znp issue 296](https://github.com/zigpy/zigpy-znp/issues/296)). The same coordinator model showed no such problem with Zigbee2MQTT.

> [!NOTE]
> The external converter is written for Zigbee2MQTT 2.12.1 or later and the quirk for Home Assistant 2026.7 or later. In Home Assistant the entities are named `Red button`, `Green button`, `Battery` and `Battery voltage`, whether the device is connected through ZHA or through Zigbee2MQTT. In the Zigbee2MQTT device page the buttons appear as `button_red` and `button_green`, the battery as `battery` and `voltage`.

## Device Usage

* Connect Device to Zigbee Network: Plug in the battery (or the `USB-C cable`) to start the connection process; both LEDs blink slowly while the device looks for a network. In Zigbee2MQTT, select `Permit Join` to allow the device to connect; in Home Assistant, add a new device in the Zigbee Home Automation integration. The LEDs stop blinking once the device has joined. A device that is not paired within 10 minutes stops searching and sleeps; press either button to let it search for another 10 minutes. To connect the device to another network, hold both buttons for 10 seconds: both LEDs light for a second, the device forgets its network and starts searching again.

* Out of Range: When no poll is answered for 16 minutes (the device out of range, or the coordinator down that long) the device makes one rejoin attempt and then sleeps without a network. It tries again quietly once an hour, and at once when a button is pressed, with both LEDs blinking for the few seconds of the attempt; no `Permit Join` is needed, and presses work again as soon as the attempt succeeds. The press that started a successful attempt is delivered with it (the LED flashes once); a press made while the network is still out of reach is dropped and its LED stays dark. Days or weeks out of range cost almost no battery.

* Buttons: Hold the device with the USB-C end toward the wrist: the buttons then lie under the thumb and the LEDs stay in view above it. Each button reports `ON` when it is pressed and `OFF` when it is released (`Red button` and `Green button`). The LED beside a button lights when its press has reached the coordinator and goes out when its release has; a press without light means the report did not get through (the device is out of range or the network is down). The device stays awake while a button is held or a LED is lit and while a computer is connected to its USB-C port; otherwise it sleeps between events. It checks with the coordinator every 2 minutes, and every second for a minute after a button press; press a button first when Zigbee2MQTT or Home Assistant needs to reach the device (reconfigure, identify, bind).

* Battery: The device reports the battery percentage and voltage every 4 hours and after each join. Below 3.3 V it reports 0 %, and after every release the LED beside the button gives three short flashes to say that the battery is low. Charge the battery through the XIAO's USB-C port; a full charge takes about 5 hours.

* Identify: `Identify` from Zigbee2MQTT or Home Assistant blinks both LEDs for the requested time.

> [!NOTE]
> The device is a sleepy end device: it polls its parent every 2 minutes, and a parent keeps a message for a sleeping device for only about 8 seconds. A command sent while the device sleeps (`Identify`, or a manual read of an attribute) is therefore lost; press a button first, which makes the device poll every second for a minute. At 10 presses a day the battery lasts about 10 months without recharging.

<!--- Category: Devices, Tags: Zigbee, Button Sensor --->