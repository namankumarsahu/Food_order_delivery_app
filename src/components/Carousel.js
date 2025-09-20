import React from 'react'

export default function Carousel() {
  return (
    <div>
        <div>
        <div id="carouselExampleControls" className="carousel slide carousel-fade" data-bs-ride="carousel" style={{objectFit:"contain !important"}}>
  <div className="carousel-inner" id="carousel">
    <div className='carousel-caption' style={{zIndex:"10"}}>
    <form class="d-flex">
      <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
      <button class="btn bg-success text-white" type="submit">Search</button>
    </form>
    </div>
    <div className="carousel-item active">
      <img src="/slide1.jpg" className="d-block w-100 h-[1vh]" style={{filter:"brightness(30%)"}} alt="..."/>
    </div>
    <div className="carousel-item ">
      <img src="slide2.jpg" className="d-block w-100 h-[1vh]" style={{filter:"brightness(30%)"}} alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="slide3.jpg" className="d-block w-100 h-[1vh]" style={{filter:"brightness(30%)"}} alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
    </div>
   </div>
  )
}
