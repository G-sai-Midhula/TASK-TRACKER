// TeamGroups.jsx
import { Plus, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useTask } from '../context/TaskContext';
import '../styles/groups.css';
import '../styles/dashboard.css';

const TeamGroups = () => {
  const { groups } = useTask();
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <Sidebar />
      
      <div className="dashboard-main">
        <Navbar />
        
        <div className="dashboard-content">
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Team Groups</h1>
              <p className="dashboard-subtitle">Collaborate with your teams and manage group tasks</p>
            </div>
          </div>

          <div className="groups-grid">
            {groups.map((group, index) => (
              <div 
                key={group.id} 
                className="group-card"
                onClick={() => navigate(`/groups/${group.id}`)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="group-card-header">
                  <div className="group-card-icon">{group.icon}</div>
                  <h3 className="group-card-title">{group.name}</h3>
                  <div className="group-card-members">
                    <Users size={16} />
                    <span>{group.members.length} members</span>
                  </div>
                </div>

                <div className="group-card-body">
                  <p className="group-card-description">{group.description}</p>
                  
                  <div className="group-stats">
                    <div className="group-stat">
                      <div className="group-stat-value">{group.stats.total}</div>
                      <div className="group-stat-label">Total</div>
                    </div>
                    <div className="group-stat">
                      <div className="group-stat-value">{group.stats.inProgress}</div>
                      <div className="group-stat-label">Active</div>
                    </div>
                    <div className="group-stat">
                      <div className="group-stat-value">{group.stats.completed}</div>
                      <div className="group-stat-label">Done</div>
                    </div>
                  </div>
                </div>

                <div className="group-card-footer">
                  <div className="group-members-list">
                    {group.members.slice(0, 4).map((member, idx) => (
                      <div key={idx} className="member-avatar" title={member.name}>
                        {member.avatar}
                      </div>
                    ))}
                    {group.members.length > 4 && (
                      <div className="member-count">+{group.members.length - 4}</div>
                    )}
                  </div>
                  <span className={`group-status ${group.status}`}>{group.status}</span>
                </div>
              </div>
            ))}

            <div className="create-group-card">
              <div className="create-group-icon">
                <Plus size={36} />
              </div>
              <h3 className="create-group-text">Create New Group</h3>
              <p className="create-group-subtext">
                Start collaborating with your team on new projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamGroups;
