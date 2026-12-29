import { Card, CardBody, Col, Row } from "reactstrap"
import "../styles/Register/register.css";
import AuthBranding from "../components/AuthBranding/AuthBranding";
import RegisterForm from "../components/AuthBranding/RegisterForm";

const Register = () => {
  return (
    <>
    <div style={{
        backgroundColor: "#F1F2F6"
    }}>
        <Card>
                <CardBody>
                <div className="header-section d-flex justify-content-between align-items-center mb-4 shadow-sm">
                        <h5>BlogVerse</h5>
                        <p>Create your account</p>
                </div>
                <Row className="align-items-stretch g-3">
                        <Col md={6} className="d-flex">
                        <AuthBranding />
                        </Col>
                        <Col md={6} className="d-flex">
                        <RegisterForm />
                        </Col>
                </Row>
                </CardBody>
        </Card>
    </div>
    </>
  )
}

export default Register