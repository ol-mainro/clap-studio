import { useForm, ValidationError } from '@formspree/react';
import { motion } from 'framer-motion';
import { config } from '../config';
import './Contact.css';

export const Contact = () => {
  const [state, handleSubmit] = useForm(config.formspreeId);

  if (state.succeeded) {
    return (
      <motion.div 
        className='contact-success'
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <h2>Merci pour votre message !</h2>
        <p>L'équipe de Clap Studio vous recontactera très bientôt pour discuter de votre projet.</p>
        <button onClick={() => window.location.reload()} className='btn btn-primary'>Envoyer un autre message</button>
      </motion.div>
    );
  }

  return (
    <div className='contact-page'>
      <header className='contact-header'>
        <h1>Prêts à faire du bruit ?</h1>
        <p>Parlez-nous de votre projet, nous avons hâte de l'écouter.</p>
      </header>

      <motion.form 
        onSubmit={handleSubmit}
        className='contact-form'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className='form-group'>
          <label htmlFor='email'>Votre email</label>
          <input id='email' type='email' name='email' required placeholder='exemple@email.com' />
          <ValidationError prefix='Email' field='email' errors={state.errors} />
        </div>

        <div className='form-group'>
          <label htmlFor='projectName'>Nom du projet</label>
          <input id='projectName' type='text' name='projectName' required placeholder='Ex: Les Aventures de Mini Max' />
        </div>

        <div className='form-row'>
          <div className='form-group'>
            <label htmlFor='target'>Public cible</label>
            <select id='target' name='target'>
              <option value='0-3'>0-3 ans</option>
              <option value='3-6'>3-6 ans</option>
              <option value='6-10'>6-10 ans</option>
              <option value='10+'>10 ans et +</option>
            </select>
          </div>
          <div className='form-group'>
            <label htmlFor='type'>Type de contenu</label>
            <select id='type' name='type'>
              <option value='conte'>Conte / Fiction</option>
              <option value='podcast'>Podcast</option>
              <option value='chanson'>Chanson / Musique</option>
              <option value='autre'>Autre</option>
            </select>
          </div>
        </div>

        <div className='form-group'>
          <label htmlFor='message'>Votre message</label>
          <textarea id='message' name='message' required placeholder='Dites-nous en plus...' rows={5}></textarea>
          <ValidationError prefix='Message' field='message' errors={state.errors} />
        </div>

        {/* Honeypot */}
        <input type='text' name='_gotcha' style={{ display: 'none' }} />

        <button type='submit' disabled={state.submitting} className='btn btn-primary submit-btn'>
          {state.submitting ? 'Envoi en cours...' : 'Envoyer mon projet'}
        </button>
      </motion.form>
    </div>
  );
};
