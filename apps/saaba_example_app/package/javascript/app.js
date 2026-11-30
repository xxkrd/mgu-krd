/**
 * Saaba Example App
 * Template for creating MGU Store apps
 */

const OnlineApp = require('oap-sdk/src/core/OnlineApp');
const logging = require('oap-sdk/src/logging/logging');

class SaabaExampleApp extends OnlineApp {
    constructor() {
        super();
        this.logger = logging.getLogger('saaba_example_app');
        this.logger.info('Saaba Example App starting...');
    }

    /**
     * Called when app is initialized
     */
    onInit() {
        this.logger.info('App initialized');

        // Set up your app here
        this.setupUI();
    }

    /**
     * Set up the user interface
     */
    setupUI() {
        // TODO: Set up RHMI screens and event handlers
        this.logger.info('UI setup complete');
    }

    /**
     * Called when app is started
     */
    onStart() {
        this.logger.info('App started');
    }

    /**
     * Called when app is stopped
     */
    onStop() {
        this.logger.info('App stopped');
    }

    /**
     * Called when app receives HMI event
     */
    onHMIEvent(event) {
        this.logger.debug('HMI Event:', event);
    }
}

// Export the app
module.exports = SaabaExampleApp;
