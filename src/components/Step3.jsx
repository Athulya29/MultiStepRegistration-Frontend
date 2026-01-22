export default function Step3({ formData, back }) {

  async function handleSubmit() {
    console.log("Final Submitted Data:", formData);

    await fetch("http://localhost:5000/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    alert("Registration Successful!");
  }

  return (
    <section>
      <h2>Review & Submit</h2>

      {Object.entries(formData).map(([key, value]) => (
        <p key={key}>
          <strong>{key}:</strong> {value}
        </p>
      ))}

      <div className="buttons">
        <button onClick={back}>Back</button>
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </section>
  );
}
