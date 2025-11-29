import { PersonAvatar } from './components/PersonAvatar';
import { UserCard } from './components/UserCard';
import { mockUser } from './components/mockUser';
import './App.css';

function App() {
    return (
        <div className="app-container">
            <div className="main-layout">
                <div className="avatar-wrapper">
                    <PersonAvatar fillPercentage={mockUser.fillPercentage} />
                </div>
                <div className="card-wrapper">
                    <UserCard user={mockUser} />
                </div>
            </div>
        </div>
    );
}

export default App;