import { useState } from 'react'
import './App.css'
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import Details from './components/Details';
import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from "react-router-dom";
import NavigationBar from './components/NavigationBar';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  function addFeed(feed){
    setFeedbacks([...feedbacks, feed]);
  }

  return (
    <>
      <NavigationBar/>
      <Routes>
        <Route path="/addfeedback" element={<FeedbackForm onSub={addFeed} />} />
        <Route path="/" element={<FeedbackList feedbacks={feedbacks}/>} />
        <Route path="/details/:id" element={<Details feedbacks={feedbacks} />} />
      </Routes>
    </>
  )
}

export default App
