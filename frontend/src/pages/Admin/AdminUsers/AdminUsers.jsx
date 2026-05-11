import React, { useState, useEffect } from 'react';
import { getAllUsers, updateUserRole, deleteUser } from '../../../services/admin.service';
import { Trash2, UserCog, Shield, User, Briefcase } from 'lucide-react';
import './AdminUsers.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getAllUsers();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (id, currentRole) => {
    // Basic cycling: user -> owner -> admin -> user
    const roles = ['user', 'owner', 'admin'];
    const nextIndex = (roles.indexOf(currentRole) + 1) % roles.length;
    const newRole = roles[nextIndex];

    if (window.confirm(`Changer le rôle de l'utilisateur en ${newRole} ?`)) {
      try {
        await updateUserRole(id, newRole);
        setUsers(users.map(u => u._id === id ? { ...u, role: newRole } : u));
      } catch (error) {
        alert('Échec de la mise à jour du rôle');
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      try {
        await deleteUser(id);
        setUsers(users.filter(u => u._id !== id));
      } catch (error) {
        alert('Échec de la suppression');
      }
    }
  };

  const translateRole = (r) => {
    const map = {
      'user': 'Utilisateur',
      'owner': 'Propriétaire',
      'admin': 'Administrateur'
    };
    return map[r] || r;
  };

  if (loading) return <div>Chargement des utilisateurs...</div>;

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Gérer les utilisateurs</h1>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Date d'inscription</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td>
                  <div className="user-name-cell">
                    <div className={`user-avatar ${user.role}`}>
                      {user.role === 'admin' ? <Shield size={16} /> : user.role === 'owner' ? <Briefcase size={16} /> : <User size={16} />}
                    </div>
                    <strong>{user.name}</strong>
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-badge ${user.role}`}>
                    {translateRole(user.role)}
                  </span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <div className="admin-actions">
                    <button 
                      onClick={() => handleRoleChange(user._id, user.role)}
                      className="action-btn role-btn"
                      title="Changer le rôle"
                    >
                      <UserCog size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(user._id)} 
                      className="action-btn delete-btn"
                      title="Supprimer l'utilisateur"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
