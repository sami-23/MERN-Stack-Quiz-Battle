// Main App component for React client
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Lobby from './components/Lobby';
import Room from './components/Room';
import Leaderboard from './components/Leaderboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route path="/" exact component={Lobby} />
          <Route path="/room/:id" component={Room} />
          <Route path="/leaderboard" component={Leaderboard} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;