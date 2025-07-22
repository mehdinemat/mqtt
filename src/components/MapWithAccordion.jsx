// components/MapWithAccordion.tsx
import { Box, Accordion, AccordionItem, AccordionButton, AccordionPanel, AccordionIcon } from "@chakra-ui/react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icon issue in Leaflet
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;


const locations = [
  {
    position: [51.505, -0.09],
    title: "Location 1",
    description: "This is a description for location 1.",
  },
  {
    position: [51.515, -0.1],
    title: "Location 2",
    description: "This is a description for location 2.",
  },
];

const MapWithAccordion = ({ data }) => {
  console.log(data?.address?.geometry?.location?.lat)
  return (
    <Box height="250px" width="100%" borderRadius={'15px'} overflow={'hidden'}>
      <MapContainer center={[data?.address?.geometry?.location?.lat, data?.address?.geometry?.location?.lng]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {locations.map((loc, index) => (
          <Marker key={index} position={[data?.address?.geometry?.location?.lat, data?.address?.geometry?.location?.lng]}>
            <Popup>
              <Accordion allowToggle>
                <AccordionItem>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      {loc.title}
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>{loc.description}</AccordionPanel>
                </AccordionItem>
              </Accordion>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </Box>
  );
};

export default MapWithAccordion;
