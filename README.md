# Button Sensor Zigbee Device

The Button Sensor is a small battery-powered Zigbee remote with two big buttons, one red and one green, each with its own indicator light, in a palm-sized 3D-printed case. It joins your Zigbee network like any other sensor, and every press and release reaches Home Assistant or Zigbee2MQTT within a fraction of a second, so an automation can switch a scene, close the blinds, start a timer or call for help from wherever the device happens to lie. A light beside the button tells you that the press has arrived.

![Figure 1 (Button Sensor Zigbee Device)](./Images/Device%20-%202.jpg)

> [!NOTE]
> The photo shows the previous revision of the case. In the current revision the two light pipes sit on the other side of the buttons, away from the USB-C end.

## Description

The device is a single unit:

* Controller: A Seeed Studio XIAO ESP32-C6 module on a small custom circuit board, 33 x 49 mm, with two sealed 10 mm MEC tactile switches under 9.6 mm snap-on caps, two indicator LEDs lit through light pipes in the cover, a battery socket and a handful of passive parts. The module runs the Zigbee radio and the firmware and charges the battery through its USB-C port, which is reachable through an opening in the case.
* Battery: A protected 3.7 V lithium polymer cell of 500 mAh on the base of the case, under the board. There is no power switch; the device sleeps between events and runs for about ten months on a charge at ten presses a day.
* Case: A base and a cover, both 3D printed without supports, held together by four M2 screws. The red and green caps come through the cover, a small clear light pipe beside each cap carries its LED to the surface, and the USB-C connector sits in an opening at one end.

Everything needed to build the device is in this repository: the [Gerber files](./Gerbers) for the circuit board, the [print files](./Parts) for the case, the [prebuilt firmware](./Binaries), the [Home Assistant and Zigbee2MQTT definitions](./Integrations), and the [assembly diagram and the board polarity guide](./Guides). The files are firmware version 1.0.2 and revision C of the circuit board. The design sources of the circuit board and the case and the source code of the firmware are not included.

## Features

In your smart home software the Button Sensor appears as two buttons and a battery:

* Red button and Green button: Each reports `ON` the moment it is pressed and `OFF` when it is released, so an automation can react to the press itself, to the release, or to how long the button was held.
* Battery: The charge in percent and the cell voltage, reported every four hours and after every join. When the cell runs low, each release is followed by three short flashes of the LED beside the button.
* Delivery light: The LED beside a button lights when its press has reached the coordinator and goes out when the release has. A press without light means the report did not get through, so you never have to guess whether the house heard you.
* Identify and pairing: `Identify` from Home Assistant or Zigbee2MQTT blinks both LEDs. Both LEDs blink slowly while the device looks for a network, and holding both buttons for ten seconds moves it to a different network.
* Power aware: The device sleeps between events and checks with the coordinator every two minutes, and every second for a minute after a press so the coordinator can reconfigure or identify it. Out of range it gives up after a quarter of an hour and sleeps, trying again once an hour and at every press; days or weeks away cost almost no battery, and it reconnects on its own when it is back in range, without pairing again.

## Benefits

* One press, any action: A physical button is faster than any phone screen and works for guests, children and anyone who does not want an app. Two buttons give two commands, and press, release and hold timing give more.
* Feedback you can trust: The button lights only when the command has arrived. Out of range or with the network down, it stays dark, and you know at once.
* Months on a charge: The cell lasts about ten months at ten presses a day and charges from any USB-C cable in about five hours. There are no coin cells to buy and throw away.
* Local and private: Zigbee needs no Wi-Fi, no cloud account and no app. The device keeps working when the internet is down, and nothing about your home leaves the house.
* Goes where you go: Take it to the garden, the garage or the car. When it is out of reach of the network it sleeps instead of draining its battery, and it rejoins by itself when it is back.
* Easy to automate: Because it shows up as two ordinary buttons, every automation you already use can be triggered by it. The only additions are a small [converter file](./Integrations/Button_Sensor.mjs) for Zigbee2MQTT or a [quirk file](./Integrations/Button_Sensor.py) for Home Assistant, both in this repository.
* Affordable and undemanding: It is built from a handful of common parts, a small circuit board, a standard lithium cell and two 3D-printed parts, and it is tested with Zigbee2MQTT and with Home Assistant.

## Usage

* Bedside and sofa: Red turns everything off for the night, green switches on the reading light or the morning scene, and the device lies wherever the hand reaches first.
* Leaving and arriving: A button by the door arms the alarm, closes the blinds and turns the lights off in one press; the other disarms and welcomes you back.
* Help and check-in: Give the device to an elderly relative or a child. Green means "all is well", red calls for help, and the light on the button confirms that the message got through. An RGB LED Stick in another room can show the call.
* Kitchen and laundry: Start a cooking timer, acknowledge that the washing machine has been emptied, or silence a reminder without touching a wet screen.
* Workshop and garage: Open the garage door, switch the dust extraction with the saw, or mark a 3D print as collected, with gloves on and no phone in reach.
* Garden and outbuildings: Switch the irrigation or the shed light from where you stand, as long as the device is within range of the network.
* Not an emergency button: The device is a hobby remote, not a medical alert or emergency call system. Use it for convenience and for a friendly check-in, next to the phone or the alarm a person at risk needs, never in place of them.

## Getting Started

Order the circuit board with the [Gerber archive](./Gerbers/Button_Sensor_Gerbers.zip), print the base and the cover from the [print files](./Parts), solder the few components and the XIAO module, and connect the battery. Flash the [prebuilt firmware](./Binaries) to the XIAO ESP32-C6 over USB, plug in the battery and allow new devices to join in Zigbee2MQTT or Home Assistant. Once the LEDs stop blinking, press a button: it lights when the press has arrived, and from then on the two buttons are triggers in your automations.

The [Button Sensor Zigbee Device User Manual](./Button%20Sensor.md) has the complete bill of materials with part links, step-by-step assembly instructions with photos, the firmware flashing procedure, and the setup of the Zigbee2MQTT converter and the Home Assistant quirk.

## Support

There are two support options:

* Free support: Use the [issues](https://github.com/ByteZoo-Automations/button-sensor/issues) of this repository. They are answered on a best-effort basis, with no guaranteed response or resolution time (no SLA).
* Paid support: See [Support Options](https://github.com/ByteZoo-Automations/guides/blob/main/Guides/Support%20Options.md).

## Disclaimer

The Button Sensor is a do-it-yourself design. The assembled device has not been tested or certified against any safety, radio or other regulatory standard. It is not a safety device and not an emergency call system: a press reaches your smart home only while the device is in range, its battery is charged and the Zigbee network, the coordinator and the smart home software are running, so do not rely on it alone to call for help. The case is not waterproof: keep the device out of rain and standing water. The device contains a lithium polymer battery, which can overheat or catch fire when it is damaged, short-circuited or connected with reversed polarity; do not use a swollen or damaged cell. You build and use it at your own risk, and you are responsible for its safety and for its compliance with the laws that apply to you. The content of this repository is provided "as is", without warranty of any kind, under the [MIT License](./LICENSE.md). The prebuilt firmware contains third-party software under its own licenses, listed in [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md).

<!--- Category: Devices, Tags: Zigbee, Button Sensor --->