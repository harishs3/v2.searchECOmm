import { withMiddlewareAuthRequired } from '@auth0/nextjs-auth0/edge';

export default withMiddlewareAuthRequired();

export const config = {
    matcher: ['/loading', '/checkout', '/blog'], // Array of paths to protect

};