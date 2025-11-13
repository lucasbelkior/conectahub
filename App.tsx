import React, { useState, useEffect, useCallback } from 'react';
import { Post as PostType, User } from './types';
import { generateMockFeed } from './services/geminiService';
import PostCard from './components/PostCard';
import CreatePost from './components/CreatePost';
import { HomeIcon, UsersIcon, ChatIcon, BellIcon, ConectaLogo, UserIcon } from './components/Icons';

// Placeholder Pages for navigation
const ProfilePage: React.FC = () => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold">Meu Perfil</h1>
      <p className="mt-4 text-gray-600">Esta é a página do seu perfil. Informações do usuário e configurações aparecerão aqui.</p>
    </div>
);
const GroupsPage: React.FC = () => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold">Grupos</h1>
      <p className="mt-4 text-gray-600">Aqui você poderá ver e gerenciar seus grupos.</p>
    </div>
);
const MessagesPage: React.FC = () => (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold">Mensagens</h1>
      <p className="mt-4 text-gray-600">Sua caixa de entrada de mensagens aparecerá aqui.</p>
    </div>
);


const App: React.FC = () => {
    const [posts, setPosts] = useState<PostType[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeView, setActiveView] = useState('home');

    const currentUser = {
        name: 'Alex Johnson',
        avatarUrl: 'https://picsum.photos/201'
    };

    const loadFeed = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            const feedPosts = await generateMockFeed();
            setPosts(feedPosts);
        } catch (err) {
            setError('Falha ao carregar o feed. Tente novamente mais tarde.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (activeView === 'home') {
            loadFeed();
        }
    }, [activeView, loadFeed]);
    
    const handleCreatePost = (content: string) => {
        const newPost: PostType = {
            id: `new-${Date.now()}`,
            author: { id: 'user-current', name: currentUser.name, avatarUrl: currentUser.avatarUrl, title: 'Lead Developer' },
            content: content,
            createdAt: new Date().toISOString(),
            comments: [],
            reactions: []
        };
        setPosts(prevPosts => [newPost, ...prevPosts]);
    };

    const Header: React.FC = () => (
        <header className="bg-primary-dark shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <ConectaLogo className="h-12 w-auto" />
                    <div className="relative hidden md:block">
                        <input
                            type="text"
                            placeholder="Pesquisar no Conecta Hub..."
                            className="bg-gray-800 text-white rounded-full pl-10 pr-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-primary-light-blue"
                        />
                         <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                         </div>
                    </div>
                </div>
                <div className="flex items-center space-x-4">
                    <button className="p-2 rounded-full hover:bg-gray-700 text-gray-300 hover:text-white transition-colors">
                        <BellIcon className="w-6 h-6" />
                    </button>
                    <img src={currentUser.avatarUrl} alt={currentUser.name} className="w-10 h-10 rounded-full border-2 border-primary-blue" />
                </div>
            </div>
        </header>
    );

    const LeftSidebar: React.FC = () => {
        const navItems = [
            { id: 'home', label: 'Início', icon: HomeIcon },
            { id: 'profile', label: 'Meu Perfil', icon: UserIcon },
            { id: 'groups', label: 'Grupos', icon: UsersIcon },
            { id: 'messages', label: 'Mensagens', icon: ChatIcon },
        ];
    
        return (
            <aside className="hidden lg:block w-64 sticky top-16 h-[calc(100vh-4rem)] p-4">
                <nav className="space-y-2">
                     {navItems.map(item => {
                        const isActive = activeView === item.id;
                        const Icon = item.icon;
                        return (
                            <button
                                key={item.id}
                                onClick={() => setActiveView(item.id)}
                                className={`flex items-center space-x-3 px-3 py-2 rounded-lg w-full text-left transition-colors ${
                                    isActive 
                                    ? 'bg-blue-100 text-primary-blue font-bold' 
                                    : 'text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                <Icon className="w-6 h-6" /> <span>{item.label}</span>
                            </button>
                        );
                    })}
                </nav>
            </aside>
        );
    };
    
    const RightSidebar: React.FC = () => (
        <aside className="hidden xl:block w-80 sticky top-16 h-[calc(100vh-4rem)] p-4">
            <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
                <h3 className="font-bold text-lg mb-3">Tópicos em Destaque</h3>
                <ul className="space-y-2 text-gray-700">
                    <li>#LancamentoDeProduto</li>
                    <li>#TrabalhoRemoto</li>
                    <li>#InovacaoAI</li>
                    <li>#CulturaDaEmpresa</li>
                </ul>
            </div>
        </aside>
    );

    const renderContent = () => {
        switch (activeView) {
            case 'home':
                return (
                    <>
                        <CreatePost currentUser={currentUser} onCreatePost={handleCreatePost} />
                        {isLoading && (
                             <div className="text-center p-10">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto"></div>
                                <p className="mt-4 text-gray-500">Carregando Feed...</p>
                            </div>
                        )}
                        {error && <p className="text-center text-red-500">{error}</p>}
                        {!isLoading && !error && posts.map(post => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </>
                );
            case 'profile':
                return <ProfilePage />;
            case 'groups':
                return <GroupsPage />;
            case 'messages':
                return <MessagesPage />;
            default:
                return <div>Página não encontrada</div>
        }
    };

    return (
        <div className="min-h-screen bg-primary-light text-primary-dark">
            <Header />
            <main className="container mx-auto px-4 lg:px-8">
                <div className="flex">
                    <LeftSidebar />
                    <div className="flex-1 min-w-0 py-6">
                        {renderContent()}
                    </div>
                    <RightSidebar />
                </div>
            </main>
        </div>
    );
};

export default App;