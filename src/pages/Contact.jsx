export const Contact = () => {
  const handleFormSubmit = (formData) => {
    const data = Object.fromEntries(formData);
    console.log(data);
  };

  return (
    <section className="container contact-section">
      <h2>Contact Us</h2>

      <form action={handleFormSubmit} className="form">
        <input
          type="text"
          placeholder="Enter your Name"
          name="username"
          className="form-control"
          autoComplete="off"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your Email"
          className="form-control"
          autoComplete="off"
          required
        />

        <textarea
          name="message"
          placeholder="Enter your Message"
          rows="10"
          className="form-control"
          autoComplete="off"
        ></textarea>
        <button type="submit">Send</button>
      </form>
    </section>
  );
};
