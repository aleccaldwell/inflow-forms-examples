export default function ContactPage() {
  return (
    <main>
      <h1>Contact us</h1>
      <form action="https://forms.example/f/FORM_ID" method="post">
        <p><label>Name <input name="name" autoComplete="name" /></label></p>
        <p><label>Email <input name="email" type="email" autoComplete="email" required /></label></p>
        <p><label>Message <textarea name="message" required /></label></p>
        <button type="submit">Send message</button>
      </form>
    </main>
  );
}
