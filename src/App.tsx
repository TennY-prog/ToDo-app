import { Provider } from 'react-redux'
import store from './redux/store'
import './App.css'
import AddTask from './components/AddTask'
import ListTask from './components/ListTask'

function App() {

  return (
    <Provider store={store}>
      <div className="app-container">
        <header className="app-header">
          <h1>Todo Application</h1>
        </header>
        
        <main className="app-main">
          <AddTask />
          <ListTask />
        </main>
      </div>
    </Provider>
  )
}

export default App
