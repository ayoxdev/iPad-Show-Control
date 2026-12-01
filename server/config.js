/**
 * Configuration centralisée du serveur
 */

export const config = {
  // Serveur
  PORT: process.env.PORT || 9326,  // Port 9326
  HOST: '0.0.0.0',  // Écouter sur toutes les interfaces

  // WebSocket - Socket.IO engine-level heartbeat
  PING_INTERVAL: 5000,       // Ping toutes les 5 secondes
  PING_TIMEOUT: 10000,       // Timeout si pas de pong après 10 secondes
  CONNECTION_TIMEOUT: 30000, // Timeout connexion initiale 30 secondes

  // Paths
  DEVICES_CONFIG: './devices.json',
  SCENES_DIR: './scenes',
  ASSETS_DIR: './assets',
  PUBLIC_DIR: './public',

  // Fallback
  FALLBACK_IMAGE: '/assets/fallback.svg',
  FALLBACK_TIMEOUT: 30000, // Fallback après 30s d'inactivité sur l'iPad

  // Stale device cleanup
  STALE_CHECK_INTERVAL: 10000, // Vérifier les devices stale toutes les 10s
  STALE_TIMEOUT: 20000,        // Considérer un device comme stale après 20s sans ping

  // Logs
  DEBUG: process.env.DEBUG || false,
};

export const log = (context, message, data = '') => {
  if (config.DEBUG) {
    console.log(`[${new Date().toISOString()}] ${context}: ${message}`, data);
  }
};
