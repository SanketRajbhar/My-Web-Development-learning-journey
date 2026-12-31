let trafficSignalColor = "Yellow";
let value;

switch (trafficSignalColor) {
    case "Red":
    case "red":
        value = "stop";
        break;
    case "Green":
    case "green":
        value = "Go";
        break;
    case "Yellow":
    case "yellow":
        value = "Wait";
        break;
    default:
        value = "invalid trafic signal";

}

console.log(`Trafic signal color : ${trafficSignalColor}
instruction : ${value}
    `);