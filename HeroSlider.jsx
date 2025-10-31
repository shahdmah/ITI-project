import { Carousel } from "react-bootstrap";
import "./HeroSlider.css"

export default function HeroSlider() {
  return (
    <Carousel interval={3000} controls={false} indicators={false} pause={false}>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="First slide"
        />
        <Carousel.Caption>
          <h3>Latest Fashion</h3>
          <p>Discover our trending clothes collection.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://media.istockphoto.com/id/1737533288/photo/flat-lay-with-makeup-products-and-tools-on-color-background.jpg?s=1024x1024&w=is&k=20&c=zLWK4ScgqYu4YfYPXFcyGI_cNmVThXxG2AEvr3pkzow="
          alt="Second slide"
        />
        <Carousel.Caption>
          <h3>MakeUP</h3>
          <p>Upgrade your lifestyle with modern gadgets.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://media.istockphoto.com/id/1943059535/photo/woman-delighting-in-fragrance-of-perfume.jpg?s=2048x2048&w=is&k=20&c=G4sk4ZKMEg94d_Ipnjixai3AkuPZDQ5E9a2bd20IoSo="
          alt="Third slide"
        />
        <Carousel.Caption>
          <h3>Beauty Products</h3>
          <p>Everything you need for your daily care.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

