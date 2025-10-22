import React from 'react';
import Carousel from 'react-bootstrap/Carousel';


function UncontrolledExample() {
  return (
    <Carousel>
      <Carousel.Item>
        <img src='/assets/image/imagen1.jpg'
          text="imagen corporativa"
          style={{
            width: '1080px',
            height: '640px',
          }} />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src='/assets/image/imagen2.jpg' 
        text="imagen de oficina"
        style={{
          width: '1080px',
          height: '640px',
        }} />
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src='/assets/image/imagen3.jpg' 
        text="imagen de publicidad" 
        style={{
          width: '1080px',
          height: '640px',
        }}/>
        <Carousel.Caption>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default UncontrolledExample;