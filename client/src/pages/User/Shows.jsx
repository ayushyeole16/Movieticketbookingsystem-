
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux'
import { fetchShowsByMovie } from '../../redux/slices/showsSlice'
import SeatSelector from '../../components/SeatSelector'

const Shows = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch()

  const shows = useSelector(state => state.shows.list)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeShow, setActiveShow] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(()=>{
    const load = async ()=>{
      try{
        setLoading(true)
        setError('')
        await dispatch(fetchShowsByMovie(movieId)).unwrap()
      }catch(err){
        console.error(err)
        setError(err.message || 'Failed to fetch shows')
      }finally{ setLoading(false) }
    }
    load()
  },[movieId, refreshKey])

  if (loading) return <p className="text-center mt-10">Loading shows...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Available Shows</h2>

      {(!shows || shows.length === 0) ? (
        <p>No shows available for this movie</p>
      ) : (
        <div className="grid gap-4">
          {shows.map((show) => {
            const availableSeats = show.totalSeats - (show.bookedSeats?.length || 0)

            return (
              <div key={show._id} className="border rounded p-4 shadow-sm flex justify-between items-center">
                <div>
                  <p><b>Theatre:</b> {show.theatre || "N/A"}</p>
                  <p><b>Date:</b> {show.showDate ? new Date(show.showDate).toLocaleDateString() : "N/A"}</p>
                  <p><b>Time:</b> {show.showTime || "N/A"}</p>
                  <p><b>Price:</b> ₹{show.price || "N/A"}</p>
                  <p><b>Available Seats:</b> {availableSeats}</p>
                </div>

                <div className="flex flex-col items-end space-y-2">
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                    onClick={() => setActiveShow(show)}
                    disabled={availableSeats === 0}
                  >
                    Select Seats
                  </button>

                  <button
                    className="bg-green-600 text-white px-4 py-2 rounded"
                    onClick={() => {
                    
                      const bookedSet = new Set(show.bookedSeats || [])
                      const firstAvailable = Array.from({length: show.totalSeats || 0}, (_,i)=>i+1).find(n=>!bookedSet.has(n))
                      setActiveShow({ ...show, _initialSelected: firstAvailable ? [firstAvailable] : [] })
                    }}
                    disabled={availableSeats === 0}
                  >
                    Quick Book
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {activeShow && (
        <SeatSelector show={activeShow} initialSelected={activeShow._initialSelected || []} onClose={()=>setActiveShow(null)} onBooked={(bookingData)=>{
         
          setActiveShow(null)
          setLoading(true)
          dispatch(fetchShowsByMovie(movieId)).then(() => {
            setLoading(false)
          }).catch((err) => {
            console.error('Failed to refresh shows:', err)
            setLoading(false)
          })
        }} />
      )}
    </div>
  )
}

export default Shows;
 
 