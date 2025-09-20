import React, { useState, useEffect } from 'react';
import { useAddUserMutation, useUpdateUserMutation } from './userApi';
import type { User } from './user.type';

interface Props {
    selectedUser?: User | null;
    onSuccess: () => void;
}

const UserForm: React.FC<Props> = ({ selectedUser, onSuccess }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [addUser] = useAddUserMutation();
    const [updateUser] = useUpdateUserMutation();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email) return;

        const payload = {
            name,
            email,
            phone,
            password
        };

        console.log(payload);

        if (selectedUser) {
            await updateUser({ ...selectedUser, ...payload });
        } else {
            await addUser(payload);
        }

        setName('');
        setEmail('');
        setPassword('');
        setPhone('');
        onSuccess();
    };

    useEffect(() => {
        if (selectedUser) {
            setName(selectedUser.name);
            setPhone(selectedUser.phone);
            setEmail(selectedUser.email);
            setPassword('');
        } else {
            setName('');
            setPhone('');
            setEmail('');
            setPassword('');
        }
    }, [selectedUser]);

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: 20, display: 'flex', flexDirection: 'column', gap: '10px', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
            <h2>{selectedUser ? 'Update User' : 'Add User'}</h2>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Name"
                required
                style={{ padding: '10px' }}
            />
            <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter Phone"
                style={{ padding: '10px' }}
            />
            <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email"
                required
                type="email"
                style={{ padding: '10px' }}
            />
            <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                type="password"
                style={{ padding: '10px' }}
            />
            <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}>{selectedUser ? 'Update User' : 'Add User'}</button>
        </form>
    );
};
export default UserForm;
