import { useState } from "react";

export default function Step1({ formData, setFormData, next }) {
  const [errors, setErrors] = useState({});

  function validate() {
    const err = {};

    if (!formData.fullName.trim()) err.fullName = "Full name is required";

    if (!formData.email.match(/^\S+@\S+\.\S+$/))
      err.email = "Enter a valid email";

    if (!formData.gender) err.gender = "Gender is required";

    if (!formData.dob || new Date(formData.dob) > new Date())
      err.dob = "Date of birth cannot be in future";

    setErrors(err);
    return Object.keys(err).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validate()) next();
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>Personal Information</legend>

        <label>
          Full Name
          <input
            type="text"
            value={formData.fullName}
            onChange={e =>
              setFormData({ ...formData, fullName: e.target.value })
            }
          />
          {errors.fullName && <span>{errors.fullName}</span>}
        </label>

        <label>
          Date of Birth
          <input
            type="date"
            value={formData.dob}
            onChange={e =>
              setFormData({ ...formData, dob: e.target.value })
            }
          />
          {errors.dob && <span>{errors.dob}</span>}
        </label>

        <label>
          Email Address
          <input
            type="email"
            value={formData.email}
            onChange={e =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
          {errors.email && <span>{errors.email}</span>}
        </label>

        <label>
          Gender
          <select
            value={formData.gender}
            onChange={e =>
              setFormData({ ...formData, gender: e.target.value })
            }
          >
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          {errors.gender && <span>{errors.gender}</span>}
        </label>

        <button type="submit">Next</button>
      </fieldset>
    </form>
  );
}
