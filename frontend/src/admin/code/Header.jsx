const Header = () => {
    return(
        <>
            <header className="h navbar bg-light shadow navbar-dark flex-md-nowrap p-0" style = {{ height: '50px', backgroundColor : 'black' }}>
                <h3 style = {{ marginLeft : '18%'}}>Bienvenue cher administrateur</h3>
                <button className="navbar-toggler position-absolute d-md-none collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#sidebarMenu" aria-controls="sidebarMenu" aria-expanded="false" aria-label="Toggle navigation" style = {{ backgroundColor : 'black' }}>
                    <span className="navbar-toggler-icon" ></span>
                </button>
            </header>
        </>
    )
}
export default Header