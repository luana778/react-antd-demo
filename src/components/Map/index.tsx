import React, { useState } from 'react';
import 'src/assets/scss/map.scss';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { LocationInfoBox } from './LocationInfoBox';

interface EventType {
  id: string;
  title: string;
  categories: {
    id: number;
  }[];
  geometries: {
    coordinates: [number, number];
  }[];
}

const containerStyle = {
  width: '100%',
  height: '100%',
};

const initialState = {
  id: '',
  title: '',
};

const Map = (props: {
  eventData: EventType[];
  center: { lat: number; lng: number };
  zoom: number;
}) => {
  const [locationInfo, setLocationInfo] = useState(initialState);
  const { eventData, center, zoom } = props;

  return (
    <div className="map">
      <LoadScript googleMapsApiKey={process.env.REACT_APP_GGMap_Key || ''}>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={zoom}
        >
          {eventData.map((ev: EventType) => {
            if (ev.categories[0].id === 8) {
              return (
                <Marker
                  key={ev.id}
                  position={{
                    lat: ev.geometries[0].coordinates[1],
                    lng: ev.geometries[0].coordinates[0],
                  }}
                  onClick={() =>
                    setLocationInfo({ id: ev.id, title: ev.title })
                  }
                />
              );
            }
            return null;
          })}
        </GoogleMap>
      </LoadScript>

      {locationInfo.id && <LocationInfoBox info={locationInfo} />}
    </div>
  );
};

Map.defaultProps = {
  center: {
    lat: 42.3265,
    lng: -122.8756,
  },
  zoom: 6,
};

export { Map };