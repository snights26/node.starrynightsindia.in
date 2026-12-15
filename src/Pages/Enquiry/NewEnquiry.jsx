import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./NewEnquiry.css";
import api from "../../utils/api";
import {
  isBlank,
  isValidPhoneNumber,
  normalizePhoneNumber
} from "../../utils/formValidation";

function NewEnquiry() {

  const navigate = useNavigate();

  const initialForm = {
    name: "",
    contact: "",
    email: "",
    pickupCity: "",
    purpose: "",
    destination: "",
    startDate: "",
    endDate: "",
    persons: "",
    adult: "",
    child: "",
    rooms: "",
    mealplan: "",
    hotel: "",
    transport: "",
    leadSource: "",
    contactTime: "",
    status: "Pending",
    message: ""
  };

  const [form, setForm] = useState(initialForm);
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // CHILD AGES
  const [childAges, setChildAges] = useState([]);

  // HANDLE CHANGE
  const handleChange = (e) => {

    const { name, value } = e.target;

    const updatedValue =
      name === "contact"
        ? normalizePhoneNumber(value)
        : value;

    setForm(prev => ({
      ...prev,
      [name]: updatedValue
    }));

    // AUTOMATIC CHILD AGE FIELDS
    if (name === "child") {

      const count = Math.max(
        0,
        Math.min(20, Number(value) || 0)
      );

      setChildAges(prev =>
        Array.from(
          { length: count },
          (_, i) => prev[i] || ""
        )
      );
    }
  };

  // AUTO PERSON COUNT
  useEffect(() => {

    const total =
      Number(form.adult || 0) +
      Number(form.child || 0);

    setForm(prev => ({
      ...prev,
      persons: total
    }));

  }, [form.adult, form.child]);

  // HANDLE CHILD AGE CHANGE
  const handleChildAgeChange = (index, value) => {

    setChildAges(prev =>
      prev.map((age, i) =>
        i === index ? value : age
      )
    );

  };

  // SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (isSubmitting) return;

    if (
      isBlank(form.name) ||
      isBlank(form.contact) ||
      isBlank(form.destination)
    ) {
      alert("Please enter your name, 10-digit contact number, and destination.");
      return;
    }

    if (!isValidPhoneNumber(form.contact)) {
      alert("Enter a valid 10-digit contact number.");
      return;
    }

    if (
      form.startDate &&
      form.endDate &&
      form.startDate > form.endDate
    ) {
      alert("Start date cannot be later than the end date.");
      return;
    }

    // VALIDATE CHILD AGES
    const validAges = childAges.every(age =>
      age !== "" &&
      /^\d+$/.test(age) &&
      Number(age) >= 0 &&
      Number(age) <= 17
    );

    if (!validAges) {
      alert("Please enter valid ages for all children (0-17).");
      return;
    }

    try {

      setIsSubmitting(true);

      // ADD CHILD AGES TO ADDITIONAL NOTES
      const updatedMessage = childAges.length > 0
        ? `${form.message}\nChild Ages: ${childAges.join(", ")}`
        : form.message;

      const enquiryData = {
        ...form,
        message: updatedMessage
      };

      await api.post("/enquiries", enquiryData);

      setShowPopup(true);

      setForm(initialForm);
      setChildAges([]);

      setTimeout(() => {
        setShowPopup(false);
      }, 2000);

    } catch (error) {

      alert("Unable to submit enquiry");

    } finally {

      setIsSubmitting(false);

    }
  };

  return (

    <div className="enquiry-page">

      <div className="enquiry-header">
        <h1>ENQUIRE NOW</h1>
      </div>

      <form onSubmit={handleSubmit} className="enquiry-form">

        {/* CUSTOMER DETAILS */}

        <div className="form-section">

          <h3>Guest Details</h3>

          <div className="form-grid">

            <div className="field">
              <label>Guest Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Contact Number</label>

              <input
                type="tel"
                name="contact"
                value={form.contact}
                onChange={handleChange}
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                title="Enter a 10-digit contact number"
                required
              />
            </div>

            <div className="field">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Pickup City</label>
              <input
                name="pickupCity"
                value={form.pickupCity}
                onChange={handleChange}
              />
            </div>

          </div>
        </div>


        {/* TRAVEL DETAILS */}

        <div className="form-section">

          <h3>Travel Details</h3>

          <div className="form-grid">

            <div className="field">
              <label>Travel Type</label>

              <select
                name="purpose"
                value={form.purpose}
                onChange={handleChange}
                required
              >
                <option value="">Select travel type</option>
                <option value="Honeymoon">Honeymoon</option>
                <option value="Family">Family</option>
                <option value="Friends">Friends</option>
                <option value="Senior Citizen">Senior Citizen</option>
                <option value="Corporate">Corporate</option>
                <option value="Student Group">Student Group</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="field">
              <label>Destination</label>

              <input
                name="destination"
                value={form.destination}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Meal Plan</label>

              <select
                name="mealplan"
                value={form.mealplan}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="EPAI">EPAI (Room Only)</option>
                <option value="CPAI">CPAI (Breakfast)</option>
                <option value="MAPAI">MAPAI (Breakfast + Dinner)</option>
                <option value="APAI">APAI (All Meals)</option>
              </select>
            </div>

            <div className="field">
              <label>Tour Start Date</label>

              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                max={form.endDate || undefined}
              />
            </div>

            <div className="field">
              <label>Tour End Date</label>

              <input
                type="date"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                min={form.startDate || undefined}
              />
            </div>

            {/* PERSON COUNT */}

            <div className="field">

              <label>Total Persons ({form.persons})</label>

              <div className="persons-grid">

                <input
                  type="number"
                  min="0"
                  step="1"
                  name="adult"
                  value={form.adult}
                  onChange={handleChange}
                  placeholder="Adults"
                />

                <input
                  type="number"
                  min="0"
                  max="20"
                  step="1"
                  name="child"
                  value={form.child}
                  onChange={handleChange}
                  placeholder="Children"
                />

              </div>
            </div>

            <div className="field">
              <label>No. of Rooms</label>

              <input
                type="number"
                min="1"
                max="100"
                step="1"
                name="rooms"
                value={form.rooms}
                onChange={handleChange}
                inputMode="numeric"
                placeholder="e.g. 2"
              />
            </div>
            
            {/* DYNAMIC CHILD AGE FIELDS */}

            {childAges.length > 0 && (

              <div className="field">

                <label>Children Ages</label>

                <div className="persons-grid">

                  {childAges.map((age, index) => (

                    <input
                      key={index}
                      type="number"
                      min="0"
                      max="17"
                      step="1"
                      placeholder={`Child ${index + 1} Age`}
                      value={age}
                      onChange={(e) =>
                        handleChildAgeChange(index, e.target.value)
                      }
                      required
                    />

                  ))}

                </div>

              </div>

            )}


          </div>
        </div>


        {/* PREFERENCES */}

        <div className="form-section">

          <h3>Preferences</h3>

          <div className="form-grid">

            <div className="field">
              <label>Hotel Type</label>

              <select
                name="hotel"
                value={form.hotel}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>3 Star</option>
                <option>4 Star</option>
                <option>5 Star</option>
              </select>
            </div>

            <div className="field">
              <label>Transport</label>

              <select
                name="transport"
                value={form.transport}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Standard</option>
                <option>Premium</option>
                <option>Luxury</option>
              </select>
            </div>

            <div className="field">
              <label>Lead Source</label>

              <select
                name="leadSource"
                value={form.leadSource}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Instagram</option>
                <option>Website</option>
                <option>Reference</option>
                <option>WhatsApp</option>
                <option>B2B</option>
              </select>
            </div>

            <div className="field">
              <label>Preferred Contact Time</label>

              <select
                name="contactTime"
                value={form.contactTime}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
              </select>
            </div>

          </div>
        </div>


        {/* ADDITIONAL NOTES */}

        <div className="form-section">

          <h3>Additional Notes</h3>

          <div className="field full">

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
            />

          </div>
        </div>


        {/* BUTTONS */}

        <div className="form-buttons">

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/")}
          >
            Back
          </button>

          <button
            className="submit-btn"
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? "Submitting enquiry…" : "Submit Enquiry"}
          </button>

        </div>

      </form>


      {/* SUCCESS POPUP */}

      {showPopup && (

        <div className="success-popup">
          Enquiry Submitted Successfully
        </div>

      )}

    </div>
  );
}

export default NewEnquiry;
