/*
*hooks
*useState("","") => set state at your component private 
*useEffect(()=>{},[])=> set effect at your component and always to function run first at render component
*use it to fetch api 
*useContext() to send data from component to another with our props (provider)
*useMemo() to optimize between who access on state changes
*useRefs()The useRef hook lets you manage a value that’s not needed for rendering
*useReducer()If you find yourself keeping track of multiple pieces of state that rely on complex logic, useReducer may be useful.
*useCallback(()=>{},[]) The React useCallback Hook returns a memoized callback function. 
*search about props.children
///////////////////////////////////////////////////////
*props to send data from parent component to child component
///////////////////////////////////////////////////////
*routing 
*NavLink active class
*Link
*createBrowserRouter([{}])
//////////////////////////
*Helmet for seo 
/////////////////////
*outlet for extend layout
/////////////////////////////
*form at react https://formik.org/
*https://github.com/react-hook-form/react-hook-form
/////////////////////////////

*lifecycle
*constructor
*componentDidMount
*componentDidUpdate
*componentWillUnmount
////////////////////////////////
*api
*axios
*fetch
*swr
////////////////////////////
*pwa
*prop type 
*typescript
/////////////////////////////
*css
*sass
*tailwind
*material ui
*-----------
*-----------

*redux is state management
*gatsby => static web site
*next js=>dynamic web site& server side rendering
*--------------------------*

*Higher-Order Components (HOCs): Understand HOCs for reusing component logic, though hooks are often preferred now.
*Redux: Master Redux for managing complex application state. Learn about reducers, actions, the store, and middleware like redux-thunk or redux-saga.
*Lazy Loading: Use React.lazy() and Suspense to load components only when needed (code-splitting).
*Virtualization: Use libraries like react-window or react-virtualized for rendering large lists efficiently.
*Server-Side Rendering (SSR) and Static-Site Generation (SSG)
*Error Handling and Boundary 
*Implement proper error boundaries using componentDidCatch or ErrorBoundary for more resilient applications.
*Books: "React Up & Running" by Stoyan Stefanov, "Fullstack React" by Accomazzo, et al.
*Online Courses: Advanced React by Wes Bos, React for Beginners by Kent C. Dodds.
*Blogs: Follow React official blog, Dan Abramov’s blog, and dev.to for React-specific content
*/
/*
*redux state management
*state= object & action => type
*create store(reducer) => reducer = (state={key:default value}, action)
*use selector to call state 
*use dispatch to call type action 
*multi reducer =>use combineReducers({name : reducer})
*redux dev tool npm
*<provider store={name of store const}></provider>
*applyMiddleware to use at react-thunk
*action = {type: "", payload:1}
*configureStore({reducer:{},})
*createSlice(name:,initialState,reducer:{})
*/
/*
*redux toolkit
*configureStore()
*createReducer()
*createAction()
*createSlice()
*combineSlices()
*createAsyncThunk()
*createEntityAdapter()
*createSelector()
*createApi()
*fetchBaseQuery()
*<ApiProvider />
*setupListeners()
*createStore 
*combineReducers 
*applyMiddleware 
*compose 
*/
//* react-lazy load.
//*recoil for state management
