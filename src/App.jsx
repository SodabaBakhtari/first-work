import './App.css';
import Badge from './components/Badge';

function App() {
  return (
    <div className="page">

      <h2>
        About web design course, that I had finished it.
      </h2>
      <div className='appBadge'>
        <Badge label="Course:" value="Web Design" />
        <Badge label="Month:" value="8" />
        <Badge label="First Topic:" value="   HTML Courses" />
        <Badge label="Course Name:" value="CODE TO INSPIRE" />
      </div>
    </div>
  )
}
 
export default App

