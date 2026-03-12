import {useAppDispatch, useAppSelector} from '../../app/hooks.ts';
import {selectIsLoading, selectItems} from './store/homeSelectors.ts';
import Form from './components/Form/Form.tsx';
import {fetchAddLink} from './store/homeThunks.ts';
import {toast} from 'react-toastify';
import LabelLink from './components/label/labelLink.tsx';

const Home = () => {
    const dispatch = useAppDispatch();
    const link = useAppSelector(selectItems);
    const isLoading = useAppSelector(selectIsLoading);

    console.log(link);

    const onSubmitClick = async (url: string) => {
        await dispatch(fetchAddLink(url));
        toast.success('Link added successfully.');
    };

    return (
        <>
            <Form onSubmit={onSubmitClick} isLoading={isLoading} />
            {link && <LabelLink link={link} />}

        </>
    );
};

export default Home;