import { useState } from "react";
import { useActions } from '../hooks/useActions';
// import { useSelector } from 'react-redux';
import { usedTypeSelector } from '../hooks/useTypedSelector';

const RepositoriesList: React.FC = () => {
  const [term, setTerm] = useState("");
  const { searchRepositories} = useActions();
  // const state = useSelector((state: any) => state.repositories);
     const { data, error, loading} = usedTypeSelector((state) => state.repositories);
   // console.log("state", state);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    searchRepositories(term);
  };

  return (
    <div>
      <form onSubmit={onSubmit}>
        <input value={term} onChange={(e) => setTerm(e.target.value)} />
        <button>Search</button>
      </form>

        {error && <h3>{error}</h3>}
        {loading && <h3>loading...</h3>}
        {!error && !loading &&
            data.map((name) =><div key={name}>{name}</div>)
        }
    </div>
  );
};

export default RepositoriesList;


//useSelector equivalent to the class based mapStateTpProps thing