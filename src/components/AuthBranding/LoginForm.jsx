import {
  Button,
  Card,
  CardBody,
  Form,
  FormGroup,
  Input,
  Label,
} from "reactstrap";
import "../../styles/Login/LoginForm.css";
import { Link } from "react-router";
import { HiMiniArrowSmallRight } from "react-icons/hi2";

const LoginForm = () => {
  return (
    <>
      <Card className="login-card">
        <CardBody>
          <div>
            <h5>Welcome back!</h5>
            <p>Sign in to continue your account.</p>
          </div>
          <Form>
            <FormGroup>
              <Label for="email">
                <h6>Email Address</h6>
              </Label>
              <Input placeholder="email@gmail.com" className="rounded-1" />
            </FormGroup>
            <FormGroup>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <Label for="password" className="mb-0">
                  <h6>Password</h6>
                </Label>
                <Link to="/forgot-password" className="forgot-link">
                  Forgot password?
                </Link>
              </div>
              <Input placeholder="*******" />
            </FormGroup>
            <FormGroup className="d-flex align-items-center gap-2">
              <Input type="checkbox" id="rememberMe" />
              <Label check for="rememberMe" className="mb-0">
                Remember me
              </Label>
            </FormGroup>

            <Button block className="signin-btn">
              Sign in
              <HiMiniArrowSmallRight className="ms-2" />
            </Button>
          </Form>
          <div className="text-center mt-3">
                <p>Don't have an account? <Link to="/sign-up" className="singup-link">Create account</Link></p>
          </div>
        </CardBody>
      </Card>
    </>
  );
};

export default LoginForm;
