/* HTE events map · light OpenFreeMap style and viewport presets. */
(() => {
  "use strict";

  const navy = "#0B2A6F";
  const white = "#FFFFFF";
  const land = "#F6F8FB";
  const water = "#D9EDF5";
  const countryBorder = /^boundary[-_](?:2|country|disputed)(?:$|[-_])/;
  const countryLabel = /^(?:label|place)[-_]country(?:$|[-_])/;

  // Call on style.load and whenever the page language changes.
  function recolor(map, lang = "en") {
    const names = ["coalesce", ["get", `name:${lang === "tr" ? "tr" : "en"}`],
      ["get", "name:en"], ["get", "name:latin"], ["get", "name"]];

    for (const layer of map.getStyle()?.layers ?? []) {
      const { id, type } = layer;
      if (type === "background") {
        map.setPaintProperty(id, "background-color", land);
      } else if (type === "fill" && (id === "water" || layer["source-layer"] === "water")) {
        map.setPaintProperty(id, "fill-color", water);
      } else if (type === "line" && countryBorder.test(id)) {
        map.setPaintProperty(id, "line-color", navy);
        map.setPaintProperty(id, "line-opacity", 0.45);
        map.setPaintProperty(id, "line-width", ["interpolate", ["linear"], ["zoom"], 1, 0.8, 5, 1.3]);
      } else if (type === "symbol" && countryLabel.test(id)) {
        map.setPaintProperty(id, "text-color", navy);
        map.setPaintProperty(id, "text-halo-color", white);
        map.setPaintProperty(id, "text-halo-width", 1);
        map.setLayoutProperty(id, "text-field", names);
        map.setLayoutProperty(id, "text-transform", "none");
        map.setLayoutProperty(id, "text-letter-spacing", 0.02);
      } else {
        map.setLayoutProperty(id, "visibility", "none");
      }
    }
  }

  window.HTEMapLight = {
    style: "https://tiles.openfreemap.org/styles/positron",
    recolor,
    view: {
      center: [27, 51],
      zoom: 2.45,
      minZoom: 0.9,
      // Include the Atlantic and northern Europe in wide desktop fits.
      bounds: [[-23, 40], [78, 58]]
    },
    viewMobile: {
      center: [15, 51],
      zoom: 2.5,
      minZoom: 0.9,
      // Fit Europe in the clear area above the event list on phones.
      bounds: [[-12, 39], [42, 60]]
    },
    pin: {
      up: "#D71942",
      past: "#2F6BFF",
      stroke: white,
      selected: "#1FD1C6",
      "label-bg": white,
      "label-text": navy,
      "label-muted": "#5B6577"
    }
  };
})();
