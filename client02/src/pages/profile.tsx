// pages/profile.js
import { withPageAuthRequired } from '@auth0/nextjs-auth0/client';

export default withPageAuthRequired(function Profile({ user }) {
  return <div><br></br><br></br><br></br>Hello {user.name}</div>;
});

/* 
import React from 'react';
import { useUser } from '@auth0/nextjs-auth0/client';

export default function Profile() {
  const { user, error, isLoading } = useUser();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>{error.message}</div>;

  return (
    user && (
      <div>
        {user.picture && <img src={user.picture} alt={user.name ?? 'User'} />}
        <h2>{user.name}</h2>
        <p>{user.email}</p>
      </div>
    )
  );
}
*/