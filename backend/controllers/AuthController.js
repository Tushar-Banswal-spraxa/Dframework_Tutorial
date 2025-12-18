import express from 'express';
import { Auth } from '@durlabh/dframework';

class AuthController {
    constructor() {
        this.auth = new Auth();
        this.router = express.Router();
        this.setupRoutes();
    }

    setupRoutes() {
        this.router.get('/login', (req, res) => this.getSession(req, res));
        this.router.post('/login', (req, res) => this.login(req, res));
        this.router.post('/logout', (req, res) => this.logout(req, res));
    }

    getRouter() {
        return this.router;
    }

    async getSession(req, res) {
        try {
            if (req.session && req.session.user) {
                return res.json({
                    success: true,
                    userDetails: req.session.user,
                    menuDetails: req.session.menuDetails || [],
                    permissions: req.session.permissions || {}
                });
            } else {
                return res.json({
                    success: false,
                    message: 'No active session'
                });
            }
        } catch (error) {
            console.error('Session check error:', error);
            return res.status(500).json({
                success: false,
                message: 'Error checking session'
            });
        }
    }

    async login(req, res) {
        try {
            const { username, password } = req.body;

            if (!username || !password) {
                return res.status(400).json({
                    success: false,
                    message: 'Username and password are required'
                });
            }

            const result = await this.auth.authorize({ username, password, req });
            
            if (result.success) {
                const sessionData = {
                    userDetails: result.userDetails,
                    menuDetails: result.menuDetails || [],
                    permissions: result.permissions || {}
                };

                // Store in session
                req.session.user = sessionData.userDetails;
                req.session.menuDetails = sessionData.menuDetails;
                req.session.permissions = sessionData.permissions;

                return res.json({
                    success: true,
                    message: 'Login successful',
                    ...sessionData
                });
            } else {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid username or password'
                });
            }
        } catch (error) {
            console.error('Login error:', error);
            return res.status(500).json({
                success: false,
                message: 'An error occurred during login'
            });
        }
    }

    async logout(req, res) {
        try {
            // Destroy session
            req.session.destroy((err) => {
                res.clearCookie('connect.sid'); // Clear session cookie
                return res.json({
                    success: true,
                    message: 'Logout successful'
                });
            });
        } catch (error) {
            console.error('Logout error:', error);
            return res.status(500).json({
                success: false,
                message: 'An error occurred during logout'
            });
        }
    }
}

export default AuthController;
