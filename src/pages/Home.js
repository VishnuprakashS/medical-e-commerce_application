import React from 'react';
import myImage from '../img/ono.jpg';
import { Container, Row, Col } from 'react-bootstrap';
import { Person, Cart, Tag } from 'react-bootstrap-icons';
import { Link } from 'react-router-dom'; // ✅ Added for navigation

function Home() {
  return (
    <div>
      {/* ===== Top Bar ===== */}
      <div style={{ background: '#fff', borderBottom: '1px solid #ddd' }}>
        <Container>
          <Row className="align-items-center py-2">
            <Col className="d-flex justify-content-end gap-4">
              <Link to="/login" className="text-dark text-decoration-none d-flex align-items-center gap-1">
                <Person size={18} /> Hello, <span className="fw-bold">VISHNUPRAKASH</span>
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    background: 'red',
                    borderRadius: '50%',
                    display: 'inline-block',
                    marginLeft: '4px',
                  }}
                ></span>
              </Link>
              <Link to="/offers" className="text-dark text-decoration-none d-flex align-items-center gap-1">
                <Tag size={18} /> Offers
              </Link>
              <Link to="/my-cart" className="text-dark text-decoration-none d-flex align-items-center gap-1">
              <Cart size={18} /> Cart
              </Link>

            </Col>
          </Row>
        </Container>
      </div>

      {/* ===== Main Content ===== */}
      <div style={{ backgroundColor: '#B4CCB9' }}>
        {/* ===== Welcome Section ===== */}
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-md-5 text-center mb-4 mb-md-0">
              <img src={myImage} className="img-fluid rounded shadow" alt="Store" style={{ maxHeight: '350px' }} />
            </div>
            <div className="col-md-7">
              <h2 className="fw-bold text-success">Welcome to Zaraa Medicals</h2>
              <p className="lead">
                Your trusted online medical store for quality medicines and healthcare products.
                From prescription drugs to wellness supplements, we ensure fast delivery, affordable prices, and top-notch service.
              </p>
              <Link to="/about" className="btn btn-success btn-lg">Shop Now</Link>
            </div>
          </div>
        </div>

        {/* ===== Featured Products ===== */}
        <div className="container pb-5">
          <h3 className="mb-4 fw-bold text-center text-primary">Featured Categories</h3>
          <div className="row g-4">
            <div className="col-6 col-md-3 text-center">
              <div className="card shadow border-0 h-100">
                <img src="https://t4.ftcdn.net/jpg/02/76/80/31/360_F_276803150_yUZGcTLjJErZdmLw0GhDzARQY91S6yrv.jpg" className="card-img-top" alt="Medicines" />
                <div className="card-body">
                  <h5 className="card-title">Medicines</h5>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3 text-center">
              <div className="card shadow border-0 h-100">
                <img src="https://t4.ftcdn.net/jpg/02/90/36/21/360_F_290362172_UtOqiOewYzVfpH1TVhg5oDaffsgehx21.jpg" className="card-img-top" alt="Baby Care" />
                <div className="card-body">
                  <h5 className="card-title">Baby Care</h5>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3 text-center">
              <div className="card shadow border-0 h-100">
                <img src="https://www.news-medical.net/image-handler/picture/2021/4/shutterstock_612306596.jpg" className="card-img-top" alt="Supplements" />
                <div className="card-body">
                  <h5 className="card-title">Supplements</h5>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3 text-center">
              <div className="card shadow border-0 h-100">
                <img src="https://highpowervtls.com/wp-content/uploads/2024/06/highpowervalidation-321647-reusablemedicaldevices-blogbanner1.jpg" className="card-img-top" alt="Healthcare Devices" />
                <div className="card-body">
                  <h5 className="card-title">Healthcare Devices</h5>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Footer ===== */}
        <footer className="bg-dark text-light text-center py-3 mt-auto">
          © 2025 MediStore. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default Home;
