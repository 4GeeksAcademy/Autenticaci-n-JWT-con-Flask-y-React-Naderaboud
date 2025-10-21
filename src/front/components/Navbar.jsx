import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
	const navigate = useNavigate()

	const clearToken = () => {
		const token = localStorage.clear("token")
	}

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">React Boilerplate</span>
				</Link>
				<div className="ml-auto">
					<div className="d-flex flex-row justify-content-end gap-1">
						<button
							className="btn btn-primary"
							onClick={() => navigate("/signup")}
						>
							Registrarse
						</button>

						<button
							className="btn btn-secondary"
							onClick={() => navigate("/login")}
						>
							Iniciar sesión
						</button>
						<button
							className="btn btn-danger"
							onClick={clearToken}
						>
							Cerrar sesión
						</button>
					</div>
				</div>
			</div>
		</nav>
	);
};