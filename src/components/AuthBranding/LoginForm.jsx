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
import { useState } from "react";
import { useNavigate } from "react-router";
import { doLogin } from "../../api/authServices";
import toast from "react-hot-toast";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await doLogin(formData);
      if (response.mfaRequired) {
        sessionStorage.setItem("mfaToken", response.mfaToken);
        navigate("/verify-mfa");
        return;
      }
      localStorage.setItem("accessToken", response.accessToken);
      localStorage.setItem("refreshToken", response.refreshToken);
      navigate("/dashboard");
      toast.success("Successfully login");
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to Login");
      console.log(e?.response?.data?.message || e);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Card className="login-card">
        <CardBody>
          <div>
            <h5>Welcome back!</h5>
            <p>Sign in to continue your account.</p>
          </div>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label for="email">
                <h6>Email Address</h6>
              </Label>
              <Input placeholder="email@gmail.com" className="rounded-1" id="email" type="email" name="email" required value={formData.email} onChange={handleChange} />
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
              <Input id="password" name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Enter your password here..." required/>
            </FormGroup>
            <FormGroup className="d-flex align-items-center gap-2">
              <Input type="checkbox" id="rememberMe" />
              <Label check for="rememberMe" className="mb-0">
                Remember me
              </Label>
            </FormGroup>

            <Button type="submit" block className="signin-btn" disabled={loading}>
              {loading ? "Signing in...." : "Sign in"}
              <HiMiniArrowSmallRight className="ms-2" />
            </Button>
          </Form>
          <div className="text-center mt-3">
            <p>
              Don't have an account?{" "}
              <Link to="/sign-up" className="singup-link">
                Create account
              </Link>
            </p>
          </div>
        </CardBody>
      </Card>
    </>
  );
};

export default LoginForm;
