import React, { useState } from 'react';

const SearchWidget = () => {
  const [searchData, setSearchData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    travelers: 1,
    budget: ''
  });

  const handleInputChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search logic
    console.log('Search data:', searchData);
  };

  return (
    <div className="search-widget">
      <div className="search-container">
        <h3>Find Your Perfect Trip</h3>
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-row">
            <div className="search-field">
              <label>Destination</label>
              <select
                name="destination"
                value={searchData.destination}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Destination</option>
                <option value="kashmir">Kashmir</option>
                <option value="rajasthan">Rajasthan</option>
                <option value="goa">Goa</option>
                <option value="kerala">Kerala</option>
                <option value="ladakh">Ladakh</option>
                <option value="dubai">Dubai</option>
                <option value="thailand">Thailand</option>
              </select>
            </div>
            
            <div className="search-field">
              <label>Check-in</label>
              <input
                type="date"
                name="startDate"
                value={searchData.startDate}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="search-field">
              <label>Check-out</label>
              <input
                type="date"
                name="endDate"
                value={searchData.endDate}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="search-field">
              <label>Travelers</label>
              <select
                name="travelers"
                value={searchData.travelers}
                onChange={handleInputChange}
              >
                {[1,2,3,4,5,6,7,8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                ))}
              </select>
            </div>
            
            <div className="search-field">
              <label>Budget Range</label>
              <select
                name="budget"
                value={searchData.budget}
                onChange={handleInputChange}
              >
                <option value="">Any Budget</option>
                <option value="budget">₹10,000 - ₹25,000</option>
                <option value="mid">₹25,000 - ₹50,000</option>
                <option value="luxury">₹50,000+</option>
              </select>
            </div>
            
            <button type="submit" className="search-btn">
              Search Tours
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchWidget;
