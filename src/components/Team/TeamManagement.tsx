import React, { useState } from 'react';
import { User, Team } from '../../types';
import { Users, UserPlus, Mail, Shield, MoreVertical, Crown, Settings, User as UserIcon } from 'lucide-react';

interface TeamManagementProps {
  team: Team;
  currentUser: User;
  onInviteUser: (email: string, role: User['role']) => void;
  onUpdateUserRole: (userId: string, role: User['role']) => void;
  onRemoveUser: (userId: string) => void;
  isDarkMode?: boolean;
}

const TeamManagement: React.FC<TeamManagementProps> = ({
  team,
  currentUser,
  onInviteUser,
  onUpdateUserRole,
  onRemoveUser,
  isDarkMode = false
}) => {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<User['role']>('member');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const roles = [
    { id: 'owner', name: 'Owner', description: 'Full access to everything' },
    { id: 'admin', name: 'Admin', description: 'Manage team and settings' },
    { id: 'member', name: 'Member', description: 'Access to all features' },
    { id: 'viewer', name: 'Viewer', description: 'Read-only access' }
  ];

  const getRoleColor = (role: User['role']) => {
    switch (role) {
      case 'owner': return 'bg-purple-100 text-purple-800';
      case 'admin': return 'bg-blue-100 text-blue-800';
      case 'member': return 'bg-green-100 text-green-800';
      case 'viewer': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleIcon = (role: User['role']) => {
    switch (role) {
      case 'owner': return <Crown className="w-4 h-4" />;
      case 'admin': return <Shield className="w-4 h-4" />;
      case 'member': return <Users className="w-4 h-4" />;
      case 'viewer': return <UserIcon className="w-4 h-4" />;
      default: return <UserIcon className="w-4 h-4" />;
    }
  };

  const handleInvite = () => {
    if (inviteEmail && inviteRole) {
      onInviteUser(inviteEmail, inviteRole);
      setInviteEmail('');
      setInviteRole('member');
      setShowInviteModal(false);
    }
  };

  const canManageUser = (targetUser: User) => {
    if (currentUser.role === 'owner') return true;
    if (currentUser.role === 'admin' && targetUser.role !== 'owner') return true;
    return false;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Manajemen Tim</h2>
          <p className="mt-2 text-sm text-gray-600">
            Kelola anggota tim dan hak akses untuk {team.name}
          </p>
        </div>
        
        {(currentUser.role === 'owner' || currentUser.role === 'admin') && (
          <button
            onClick={() => setShowInviteModal(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Undang Anggota
          </button>
        )}
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-4 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isDarkMode 
                ? 'bg-gradient-to-br from-primary-900/40 to-primary-800/40' 
                : 'bg-gradient-to-br from-primary-50 to-primary-100'
            }`}>
              <Users className={`w-5 h-5 ${isDarkMode ? 'text-primary-300' : 'text-primary-600'}`} />
            </div>
            <div className="ml-3">
              <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Total Anggota</p>
              <p className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{team.members.length}</p>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-4 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isDarkMode 
                ? 'bg-gradient-to-br from-accent-900/40 to-accent-800/40' 
                : 'bg-gradient-to-br from-accent-50 to-accent-100'
            }`}>
              <Shield className={`w-5 h-5 ${isDarkMode ? 'text-accent-300' : 'text-accent-600'}`} />
            </div>
            <div className="ml-3">
              <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Admin</p>
              <p className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {team.members.filter(m => m.role === 'admin' || m.role === 'owner').length}
              </p>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-4 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isDarkMode 
                ? 'bg-gradient-to-br from-secondary-900/40 to-secondary-800/40' 
                : 'bg-gradient-to-br from-secondary-50 to-secondary-100'
            }`}>
              <Settings className={`w-5 h-5 ${isDarkMode ? 'text-secondary-300' : 'text-secondary-600'}`} />
            </div>
            <div className="ml-3">
              <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Paket</p>
              <p className={`text-xl font-bold capitalize ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{team.plan}</p>
            </div>
          </div>
        </div>

        <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border p-4 hover:shadow-xl hover:scale-105 transition-all duration-300 ${
          isDarkMode 
            ? 'bg-gray-800/80 border-gray-700/50' 
            : 'bg-white/80 border-gray-200/50'
        }`}>
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isDarkMode 
                ? 'bg-gradient-to-br from-orange-900/40 to-orange-800/40' 
                : 'bg-gradient-to-br from-orange-50 to-orange-100'
            }`}>
              <UserIcon className={`w-5 h-5 ${isDarkMode ? 'text-orange-300' : 'text-orange-600'}`} />
            </div>
            <div className="ml-3">
              <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>Aktif</p>
              <p className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {team.members.filter(m => m.isActive).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Members List */}
      <div className={`backdrop-blur-sm overflow-hidden shadow-lg rounded-xl border ${
        isDarkMode 
          ? 'bg-gray-800/80 border-gray-700/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h3 className={`text-lg font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Anggota Tim</h3>
        </div>
        
        <div className={`divide-y ${isDarkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
          {team.members.map((member) => (
            <div key={member.id} className={`px-6 py-4 flex items-center justify-between hover:${isDarkMode ? 'bg-gray-700/50' : 'bg-gray-50'} transition-colors`}>
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-primary-900/40 to-secondary-900/40' 
                    : 'bg-gradient-to-br from-primary-100 to-secondary-100'
                }`}>
                  {member.avatar ? (
                    <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full" />
                  ) : (
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-primary-300' : 'text-primary-600'}`}>
                      {member.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{member.name}</h4>
                    {member.id === team.owner.id && (
                      <Crown className="w-4 h-4 text-yellow-500" />
                    )}
                  </div>
                  <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{member.email}</p>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    Terakhir login: {member.lastLogin.toLocaleDateString('id-ID')}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}>
                  {getRoleIcon(member.role)}
                  <span className="ml-1 capitalize">{member.role}</span>
                </span>

                <div className={`w-2 h-2 rounded-full ${member.isActive ? 'bg-green-500' : 'bg-gray-300'}`} />

                {canManageUser(member) && member.id !== currentUser.id && (
                  <div className="relative">
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === member.id ? null : member.id)}
                      className={`p-1 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded transition-colors ${
                        isDarkMode 
                          ? 'text-gray-500 hover:text-gray-300 focus:ring-offset-gray-800' 
                          : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {activeDropdown === member.id && (
                      <div className={`absolute right-0 mt-2 w-48 rounded-md shadow-lg z-10 border ${
                        isDarkMode 
                          ? 'bg-gray-800 border-gray-700' 
                          : 'bg-white border-gray-200'
                      }`}>
                        <div className="py-1">
                          <div className={`px-3 py-2 text-xs font-medium uppercase tracking-wide ${
                            isDarkMode ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            Ubah Role
                          </div>
                          {roles.filter(role => role.id !== 'owner' || currentUser.role === 'owner').map((role) => (
                            <button
                              key={role.id}
                              onClick={() => {
                                onUpdateUserRole(member.id, role.id as User['role']);
                                setActiveDropdown(null);
                              }}
                              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                                member.role === role.id 
                                  ? isDarkMode 
                                    ? 'bg-primary-900/30 text-primary-300' 
                                    : 'bg-primary-50 text-primary-700'
                                  : isDarkMode
                                    ? 'text-gray-300 hover:bg-gray-700'
                                    : 'text-gray-700 hover:bg-gray-50'
                              }`}
                            >
                              <div className="flex items-center">
                                {getRoleIcon(role.id as User['role'])}
                                <span className="ml-2">{role.name}</span>
                              </div>
                            </button>
                          ))}
                          
                          <div className={`border-t mt-1 ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                            <button
                              onClick={() => {
                                onRemoveUser(member.id);
                                setActiveDropdown(null);
                              }}
                              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                                isDarkMode 
                                  ? 'text-red-400 hover:bg-red-900/20' 
                                  : 'text-red-700 hover:bg-red-50'
                              }`}
                            >
                              Hapus dari Tim
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className={`fixed inset-0 overflow-y-auto h-full w-full z-50 ${
          isDarkMode ? 'bg-gray-900 bg-opacity-75' : 'bg-gray-600 bg-opacity-50'
        }`}>
          <div className={`relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md ${
            isDarkMode 
              ? 'bg-gray-800 border-gray-700' 
              : 'bg-white border-gray-200'
          }`}>
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-lg font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Undang Anggota Baru</h3>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className={`transition-colors ${
                    isDarkMode 
                      ? 'text-gray-500 hover:text-gray-300' 
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Email
                  </label>
                  <div className="relative">
                    <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${
                      isDarkMode ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                    <input
                      type="email"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      className={`block w-full pl-10 pr-3 py-2 border rounded-md focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                        isDarkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                      placeholder="user@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-1 ${
                    isDarkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Role
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as User['role'])}
                    className={`block w-full px-3 py-2 border rounded-md focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  >
                    {roles.filter(role => role.id !== 'owner').map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.name} - {role.description}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                    isDarkMode 
                      ? 'text-gray-300 bg-gray-700 hover:bg-gray-600' 
                      : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  Batal
                </button>
                <button
                  onClick={handleInvite}
                  disabled={!inviteEmail}
                  className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors"
                >
                  Kirim Undangan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;