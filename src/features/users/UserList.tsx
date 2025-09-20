import type User from './user.type';
import { useState } from 'react';
import { useGetUsersQuery, useDeleteUserMutation } from './userApi';
import UserForm from './userForm';

const UserList = () => {
    const { data, error, isLoading, isFetching } = useGetUsersQuery();
    const [deleteUser] = useDeleteUserMutation();
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    const containerStyles: React.CSSProperties = {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        backgroundColor: '#f8fafc',
        minHeight: '100vh'
    };

    const headerStyles: React.CSSProperties = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        padding: '20px 0',
        borderBottom: '2px solid #e2e8f0'
    };

    const titleStyles: React.CSSProperties = {
        fontSize: '2rem',
        fontWeight: '700',
        color: '#1e293b',
        margin: 0
    };

    const cardStyles: React.CSSProperties = {
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        overflow: 'hidden',
        marginBottom: '20px'
    };

    const tableStyles: React.CSSProperties = {
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: '14px'
    };

    const thStyles: React.CSSProperties = {
        backgroundColor: '#f1f5f9',
        padding: '16px 20px',
        textAlign: 'left',
        fontWeight: '600',
        color: '#475569',
        borderBottom: '2px solid #e2e8f0',
        fontSize: '12px',
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
    };

    const tdStyles: React.CSSProperties = {
        padding: '16px 20px',
        borderBottom: '1px solid #f1f5f9',
        color: '#334155'
    };

    const trHoverStyles: React.CSSProperties = {
        transition: 'background-color 0.2s ease',
        cursor: 'pointer'
    };

    const buttonStyles: React.CSSProperties = {
        padding: '8px 16px',
        borderRadius: '6px',
        border: 'none',
        fontSize: '12px',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        marginRight: '8px'
    };

    const editButtonStyles: React.CSSProperties = {
        ...buttonStyles,
        backgroundColor: '#3b82f6',
        color: 'white'
    };

    const deleteButtonStyles: React.CSSProperties = {
        ...buttonStyles,
        backgroundColor: '#ef4444',
        color: 'white',
        marginRight: 0
    };

    const loadingStyles: React.CSSProperties = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px 20px',
        fontSize: '16px',
        color: '#64748b'
    };

    const errorStyles: React.CSSProperties = {
        backgroundColor: '#fef2f2',
        border: '1px solid #fecaca',
        borderRadius: '8px',
        padding: '16px',
        color: '#dc2626',
        textAlign: 'center',
        margin: '20px 0'
    };

    const emptyStateStyles: React.CSSProperties = {
        textAlign: 'center',
        padding: '60px 20px',
        color: '#64748b'
    };

    const updateIndicatorStyles: React.CSSProperties = {
        position: 'fixed',
        top: '20px',
        right: '20px',
        backgroundColor: '#3b82f6',
        color: 'white',
        padding: '8px 16px',
        borderRadius: '6px',
        fontSize: '12px',
        fontWeight: '500',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        zIndex: 1000
    };

    if (isLoading) {
        return (
            <div style={containerStyles}>
                <div style={loadingStyles}>
                    <div>🔄 Loading users...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div style={containerStyles}>
                <div style={errorStyles}>
                    ❌ Error fetching users! Please try again.
                </div>
            </div>
        );
    }

    return (
        <div style={containerStyles}>
            <div style={headerStyles}>
                <h1 style={titleStyles}>👥 User Management</h1>
                <div style={{ fontSize: '14px', color: '#64748b' }}>
                    {data?.length || 0} users
                </div>
            </div>

            <div style={cardStyles}>
                <UserForm
                    selectedUser={selectedUser}
                    onSuccess={() => setSelectedUser(null)}
                />
            </div>

            <div style={cardStyles}>
                {data && data.length > 0 ? (
                    <table style={tableStyles}>
                        <thead>
                            <tr>
                                <th style={thStyles}>ID</th>
                                <th style={thStyles}>Name</th>
                                <th style={thStyles}>Email</th>
                                <th style={thStyles}>Phone</th>
                                <th style={thStyles}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((usr: User) => (
                                <tr 
                                    key={usr.id} 
                                    style={trHoverStyles}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor = '#f8fafc';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor = 'transparent';
                                    }}
                                >
                                    <td style={tdStyles}>
                                        <span style={{ 
                                            backgroundColor: '#e2e8f0', 
                                            padding: '4px 8px', 
                                            borderRadius: '4px', 
                                            fontSize: '12px',
                                            fontWeight: '500'
                                        }}>
                                            #{usr.id}
                                        </span>
                                    </td>
                                    <td style={{ ...tdStyles, fontWeight: '500' }}>{usr.name}</td>
                                    <td style={tdStyles}>{usr.email}</td>
                                    <td style={tdStyles}>{usr.phone}</td>
                                    <td style={tdStyles}>
                                        <button 
                                            onClick={() => setSelectedUser(usr)} 
                                            style={editButtonStyles}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = '#2563eb';
                                                e.currentTarget.style.transform = 'translateY(-1px)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '#3b82f6';
                                                e.currentTarget.style.transform = 'translateY(0)';
                                            }}
                                        >
                                            ✏️ Edit
                                        </button>
                                        <button 
                                            onClick={() => deleteUser(usr.id)} 
                                            style={deleteButtonStyles}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.backgroundColor = '#dc2626';
                                                e.currentTarget.style.transform = 'translateY(-1px)';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.backgroundColor = '#ef4444';
                                                e.currentTarget.style.transform = 'translateY(0)';
                                            }}
                                        >
                                            🗑️ Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div style={emptyStateStyles}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
                        <div style={{ fontSize: '18px', fontWeight: '500', marginBottom: '8px' }}>
                            No users found
                        </div>
                        <div style={{ fontSize: '14px' }}>
                            Add your first user to get started
                        </div>
                    </div>
                )}
            </div>

            {isFetching && (
                <div style={updateIndicatorStyles}>
                    🔄 Updating...
                </div>
            )}
        </div>
    );
};
export default UserList;