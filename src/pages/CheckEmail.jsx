import { Button, Card, CardBody } from "reactstrap";
import "../styles/CheckEmail/checkemail.css";
import { FiMail } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router";

const CheckEmail = () => {
        const navigate = useNavigate();
        const location = useLocation();
        const email = location?.state?.email;
  return (
    <>
      <Card>
        <CardBody>
          <div className="check-email-page">
            <div className="check-email-card">
              <div className="email-icon">
                <FiMail size={30} />
              </div>

              <h4>Check your email!</h4>

              <p>We've sent a verification link to your email address.</p>

              <h6>{email || 'xyz@gmail.com'}</h6>

              <p>
                Please check your inbox and click the verification link to
                activate your account.
              </p>

              <Button className="back-login-btn w-100" onClick={()=>navigate('/login')}>Back to Login</Button>

              <small>Didn't receive the email? Check your spam folder.</small>
            </div>
          </div>
        </CardBody>
      </Card>
    </>
  );
};

export default CheckEmail;
