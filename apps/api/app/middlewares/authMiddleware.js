import jwt from "jsonwebtoken";

export function authenticateToken(req, res, next) {
	const authHeader = req.headers.authorization;

	// Vérifie la présence du header Authorization
	if (!authHeader) {
		return res.status(401).json({
			error: "Token manquant"
		});
	}

	// Vérifie le format Bearer <token>
	const [scheme, token] = authHeader.split(" ");

	if (scheme !== "Bearer" || !token) {
		return res.status(401).json({
			error: "Format du token invalide"
		});
	}

	try {
		// Vérifie et décode le token
		const decoded = jwt.verify(token, process.env.JWT_SECRET);

		// On stocke les infos utiles dans req.user
		req.user = decoded;

		next();
	} catch (error) {
		return res.status(401).json({
			error: "Token invalide ou expiré"
		});
	}
}