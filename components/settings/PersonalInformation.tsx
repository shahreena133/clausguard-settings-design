"use client";

interface PersonalInformationProps {
  fullName: string;
  email: string;
  onNameChange: (name: string) => void;
}

export default function PersonalInformation({
  fullName,
  email,
  onNameChange,
}: PersonalInformationProps) {
  return (
    <section className="personal-information">
      <div className="section-heading">
        <h2>Personal information</h2>
        <p>Manage your personal account details.</p>
      </div>

      <div className="form-field">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          type="text"
          value={fullName}
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Enter your full name"
          autoComplete="name"
        />
      </div>

      <div className="form-field">
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          value={email}
          readOnly
          aria-readonly="true"
        />
        <span className="field-hint">
          Your email address cannot be changed here.
        </span>
      </div>
    </section>
  );
}