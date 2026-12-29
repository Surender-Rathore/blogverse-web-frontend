import { Badge, Card, CardBody } from "reactstrap"
import "../../styles/Login/AuthBranding.css";

const AuthBranding = () => {
  return (
    <Card className="auth-card">
        <CardBody>
                <div className="auth-header-section">
                        <Badge className="branding-badge">YOUR SPACE TO WRITE</Badge>
                        <h5>Ideas deserve to be shared.</h5>
                        <p>Discover stories, share your thoughts and connect with readers.</p>
                </div>
                <div className="auth-footer-section mb-0">
                        <h5>Read. Write. Inspire.</h5>
                        <p>A community build around stories.</p>
                </div>
        </CardBody>
    </Card>
  )
}

export default AuthBranding