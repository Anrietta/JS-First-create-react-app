// import NewsItem from './components/NewsItem';
import './App.css';
import Header from './components/Header/index.jsx'

function App() {

  // const newsItem = {
  //   title: 'Some news',
  //   body: 'About this news'
  // }

  const isLogined = true;

  return (
    <Header isLogined = {isLogined}/>
  );
}

export default App;
