export const Footer = () => {
  return (
    <footer className='footer'>
      <div className='footer-content'>
        <p>© {new Date().getFullYear()} Clap Studio. Tous droits réservés.</p>
        <p>Le pôle de création sonore jeunesse lié à <a href='https://clapeditions.fr'>Clap ! Editions</a></p>
      </div>
    </footer>
  );
};
