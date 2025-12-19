import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
// this is the function that fetch the lat and lng and get the postion
import { getAddress } from '../services/apiGeocoding';

export const fetchAddress = createAsyncThunk(
  'user/fetchAddress',
  async function () {
    const getPosition = new Promise(function (resolve, reject) {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    });
    // 1) We get the user's geolocation position
    // لازم تتكتب من غير ()لانها promise وليست داله
    const positionObj = await getPosition;
    const position = {
      latitude: positionObj.coords.latitude,
      longitude: positionObj.coords.longitude,
    };
    // 2) Then we use a reverse geocoding API to get a description of the user's address, so we can display it the order form, so that the user can correct it if wrong
    const addressObj = await getAddress(position);
    const address = `${addressObj?.locality}, ${addressObj?.city} ${addressObj?.postcode}, ${addressObj?.countryName}`;
    // 3) Then we return an object with the data that we are interested in
    return { position, address };
  },
);
const initialState = {
  userName: '',
  position: {},
  address: '',
  error: '',
  status: 'idle',
};
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateName(state, action) {
      state.userName = action.payload;
    },
  },
  extraReducers: (builder) =>
    builder
      .addCase(fetchAddress.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.status = 'idle';
        state.position = action.payload.position;
        state.address = action.payload.address;
      })
      .addCase(fetchAddress.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.error.message;
      }),
});
export const { updateName } = userSlice.actions;
export default userSlice.reducer;
