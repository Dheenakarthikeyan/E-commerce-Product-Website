import React, {
  useEffect,
  useState,
} from "react";

import {
  Country,
  State,
  City,
} from "country-state-city";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  useNavigate,
} from "react-router-dom";

import Navigation from "../components/Navigation";

import CheckoutStepper from "../Cart/CheckOut";

import {
  saveShippingInfo,
} from "../features/Cart/CartSlice";

const Shipping = () => {
  const navigate =
    useNavigate();

  const dispatch =
    useDispatch();

  const existingShippingInfo =
    useSelector(
      (state) =>
        state.cart.shippingInfo
    );

  const [countries, setCountries] =
    useState([]);

  const [states, setStates] =
    useState([]);

  const [cities, setCities] =
    useState([]);

  const [shippingInfo, setShippingInfo] =
    useState({
      address: "",
      country: "India",
      countryCode: "IN",
      state: "",
      stateCode: "",
      city: "",
      pinCode: "",
      phoneNo: "",
    });

  // =====================================================
  // LOAD COUNTRIES
  // =====================================================

  useEffect(() => {
    const allCountries =
      Country.getAllCountries();

    setCountries(
      allCountries
    );
  }, []);

  // =====================================================
  // LOAD SAVED SHIPPING
  // =====================================================

  useEffect(() => {
    if (
      existingShippingInfo &&
      Object.keys(
        existingShippingInfo
      ).length > 0
    ) {
      setShippingInfo(
        existingShippingInfo
      );

      if (
        existingShippingInfo.countryCode
      ) {
        const countryStates =
          State.getStatesOfCountry(
            existingShippingInfo.countryCode
          );

        setStates(
          countryStates
        );
      }

      if (
        existingShippingInfo.countryCode &&
        existingShippingInfo.stateCode
      ) {
        const stateCities =
          City.getCitiesOfState(
            existingShippingInfo.countryCode,
            existingShippingInfo.stateCode
          );

        setCities(
          stateCities
        );
      }
    }
  }, [existingShippingInfo]);

  // =====================================================
  // COUNTRY CHANGE
  // =====================================================

  const handleCountryChange = (
    e
  ) => {
    const countryCode =
      e.target.value;

    const country =
      countries.find(
        (item) =>
          item.isoCode ===
          countryCode
      );

    const countryStates =
      State.getStatesOfCountry(
        countryCode
      );

    setStates(
      countryStates
    );

    setCities([]);

    setShippingInfo({
      ...shippingInfo,

      country:
        country?.name || "",

      countryCode:
        countryCode,

      state: "",

      stateCode: "",

      city: "",
    });
  };

  // =====================================================
  // STATE CHANGE
  // =====================================================

  const handleStateChange = (
    e
  ) => {
    const stateCode =
      e.target.value;

    const selectedState =
      states.find(
        (item) =>
          item.isoCode ===
          stateCode
      );

    const stateCities =
      City.getCitiesOfState(
        shippingInfo.countryCode,
        stateCode
      );

    setCities(
      stateCities
    );

    setShippingInfo({
      ...shippingInfo,

      state:
        selectedState?.name ||
        "",

      stateCode,

      city: "",
    });
  };

  // =====================================================
  // CITY CHANGE
  // =====================================================

  const handleCityChange = (
    e
  ) => {
    setShippingInfo({
      ...shippingInfo,

      city: e.target.value,
    });
  };

  // =====================================================
  // OTHER INPUT
  // =====================================================

  const handleChange = (
    e
  ) => {
    setShippingInfo({
      ...shippingInfo,

      [e.target.name]:
        e.target.value,
    });
  };

  // =====================================================
  // SUBMIT
  // =====================================================

  const handleSubmit = (
    e
  ) => {
    e.preventDefault();

    if (
      !shippingInfo.address ||
      !shippingInfo.country ||
      !shippingInfo.state ||
      !shippingInfo.city ||
      !shippingInfo.pinCode ||
      !shippingInfo.phoneNo
    ) {
      alert(
        "Please fill all shipping details"
      );

      return;
    }

    if (
      !/^\d{6}$/.test(
        shippingInfo.pinCode
      )
    ) {
      alert(
        "Please enter a valid 6 digit pincode"
      );

      return;
    }

    if (
      !/^\d{10}$/.test(
        shippingInfo.phoneNo
      )
    ) {
      alert(
        "Please enter a valid 10 digit phone number"
      );

      return;
    }

    dispatch(
      saveShippingInfo(
        shippingInfo
      )
    );

    navigate(
      "/order/confirm"
    );
  };

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm border p-6 md:p-8">

          <CheckoutStepper
            currentStep={1}
          />

          <h1 className="text-2xl font-bold text-gray-800 mb-8">
            Shipping Information
          </h1>

          <form
            onSubmit={
              handleSubmit
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* ADDRESS */}

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Address
                </label>

                <input
                  type="text"
                  name="address"
                  value={
                    shippingInfo.address
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter full address"
                  className="w-full border rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* COUNTRY */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Country
                </label>

                <select
                  value={
                    shippingInfo.countryCode
                  }
                  onChange={
                    handleCountryChange
                  }
                  className="w-full border rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">
                    Select Country
                  </option>

                  {countries.map(
                    (country) => (
                      <option
                        key={
                          country.isoCode
                        }
                        value={
                          country.isoCode
                        }
                      >
                        {
                          country.name
                        }
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* STATE */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  State
                </label>

                <select
                  value={
                    shippingInfo.stateCode
                  }
                  onChange={
                    handleStateChange
                  }
                  disabled={
                    !shippingInfo.countryCode
                  }
                  className="w-full border rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="">
                    Select State
                  </option>

                  {states.map(
                    (state) => (
                      <option
                        key={
                          state.isoCode
                        }
                        value={
                          state.isoCode
                        }
                      >
                        {
                          state.name
                        }
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* CITY */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  City
                </label>

                <select
                  value={
                    shippingInfo.city
                  }
                  onChange={
                    handleCityChange
                  }
                  disabled={
                    !shippingInfo.stateCode
                  }
                  className="w-full border rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="">
                    Select City
                  </option>

                  {cities.map(
                    (city, index) => (
                      <option
                        key={`${city.name}-${index}`}
                        value={
                          city.name
                        }
                      >
                        {
                          city.name
                        }
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* PINCODE */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Pincode
                </label>

                <input
                  type="text"
                  name="pinCode"
                  value={
                    shippingInfo.pinCode
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="6 digit pincode"
                  maxLength={6}
                  inputMode="numeric"
                  className="w-full border rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* PHONE */}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phoneNo"
                  value={
                    shippingInfo.phoneNo
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="10 digit phone number"
                  maxLength={10}
                  inputMode="numeric"
                  className="w-full border rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md font-semibold"
            >
              Continue to Confirm Order
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Shipping;