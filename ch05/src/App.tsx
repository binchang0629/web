import './App.css'
import Child from './components/Child'
import Child2 from './components/Child2'
import Child3 from './components/Child3'
import Emotion from './components/Emotion'
import StyledChild from './components/StyledChild'
import StyledChild2 from './components/StyledChild2'
import handsome from './assets/images/01.jpg'
function App() {
  const styles = {
    backgroundColor: 'blue',
    color: '#fff',
    fontSize: '30px',
    padding: '10px',
  }
  return (
    <>
      <h1 style={styles}>Inline Style</h1>
      <button className='btn'>app button</button>
      <Child />
      <Child2 />
      <Child3 />
      <hr />
      <StyledChild />
      <StyledChild2 />
      <Emotion />
      <hr />
      <div>
        <button className='bg-transparent text-2xl font-bold text-blue-500'>테일윈드</button>
      </div>
      <img src={handsome} alt='잘생겼다' className='img300' />
      <div className='img2'></div>
      <div style={{ width: '300px', height: '300px', background: `url(${handsome}) center/cover`}}></div>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Et vel doloribus maxime repudiandae quidem. Reprehenderit, ducimus praesentium. Est possimus totam iure et ab in? Ipsa molestias non maxime mollitia commodi.</p>
    </>
  )
}

export default App
