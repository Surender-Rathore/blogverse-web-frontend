import { Badge, Card, CardBody, Col, Row } from "reactstrap";
import AuthBranding from "../components/AuthBranding/AuthBranding";
import LoginForm from "../components/AuthBranding/LoginForm";
import "../styles/Login/LoginPage.css";

const Login = () => {
  return (
    <>
      <div
        style={{
          backgroundColor: "#F1F2F6",
        }}
        className="login-page"
      >
        <Card>
          <CardBody>
                <div className="d-flex justify-content-between align-items-center mb-4 shadow-sm">
                        <h5>BlogVerse</h5>
                        <Badge color="success">Welcome back</Badge>
                </div>
            <Row className="align-items-stretch g-3">
              <Col md={6} className="d-flex">
                <AuthBranding />
              </Col>

              <Col md={6} className="d-flex">
                <LoginForm />
              </Col>
            </Row>
          </CardBody>
        </Card>
      </div>
    </>
  );
};

export default Login;
