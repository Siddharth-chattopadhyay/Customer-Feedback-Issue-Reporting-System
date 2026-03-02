import Nav from 'react-bootstrap/Nav';
import { Link } from 'react-router-dom';

function NavigationBar() {
  return (
    <Nav defaultActiveKey="/home" as="ul" className="gap-3 text-center bg-secondary p-4 rounded">
      <Nav.Item as="li">
        <Link to="/" className='text-decoration-none text-white'>Dashboard</Link>
      </Nav.Item>
      <Nav.Item as="li">
        <Link to="/addfeedback" className='text-decoration-none text-white'>Submit Feedback</Link>
      </Nav.Item>
    </Nav>
  );
}

export default NavigationBar;