import { Button, Card, CardBody, Form, FormGroup, Input, Label } from "reactstrap";
import "../../styles/Register/registerform.css";
import { HiMiniArrowSmallRight } from "react-icons/hi2";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { doRegister } from "../../api/authServices";
import toast from "react-hot-toast";

const RegisterForm = () => {
        const [userData, setUserData] = useState({
                name:"",
                email:"",
                password:""
        });
        const [loading, setLoading] = useState(false)
        const navigate = useNavigate();
        const handleChange = (e) =>{
                const {name, value} = e.target;
                setUserData((prev)=>({
                        ...prev,
                        [name]:value
                }));
        };

        const handleSubmit = async(e)=>{
                e.preventDefault();
                setLoading(true);
                try{
                        const response = await doRegister(userData);
                        navigate('/check-email', {
                                state:{email:userData.email}
                        });
                        toast.success(response?.message || "We have sent you email please verify it");
                } catch(e){
                        toast.error(e?.response?.data?.message || "Failed to Register");
                }finally{
                        setLoading(false);
                }
        }
  return (
    <>
      <Card className="register-card rounded-2 shadow-sm">
        <CardBody>
          <div className="header-section">
            <h5>Create Account</h5>
            <p>Start your blogging journey with us.</p>
          </div>

          <Form className="mb-3" onSubmit={handleSubmit}>
                <FormGroup>
                        <Label for="name">
                                <h6>
                                        Full Name
                                </h6>
                        </Label>
                        <Input id="name" value={userData.name} onChange={handleChange} type="text" name="name" placeholder="Enter your name here" required/>
                </FormGroup>
                <FormGroup>
                        <Label for="email">
                                <h6>
                                        Email Address
                                </h6>
                        </Label>
                        <Input id="email" type="email" name="email" placeholder="email@gmail.com" value={userData.email} onChange={handleChange} required/>
                </FormGroup>
                <FormGroup>
                        <Label for="password">
                                <h6>
                                    Password
                                </h6>
                        </Label>
                        <Input id="password" type="password" name="password" placeholder="create a password" value={userData.password} onChange={handleChange} required/>
                </FormGroup>
                <p className="text-muted">choose a strong password</p>
                <Button block className="signup-btn w-100" type="submit" disabled={loading}>{loading ? "Signing up ...." : "Sign up"}<HiMiniArrowSmallRight className="ms-2"/></Button>
          </Form>
          <div className="signin-link text-center">
                <p>Already have an account? <Link to="/login">Sign in</Link></p>
          </div>
        </CardBody>
      </Card>
    </>
  );
};

export default RegisterForm;
