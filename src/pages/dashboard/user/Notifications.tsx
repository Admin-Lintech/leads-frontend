import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Button,
  CircularProgress,
  IconButton,
  Tabs,
  Tab,
  Stack,
  Badge,
  Pagination,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Launch,
  MarkEmailRead,
  Inbox,
  DoneAll,
  AllInbox,
  ArrowBack,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/stores';
import {
  markNotificationAsRead,
  markAllNotificationsAsRead,
  type Notification,
  fetchNotifications,
} from '@/stores/notification/notificationAction';
import DashboardLayout from '@/layouts/DashboardLayout';

type NotificationFilter = 'all' | 'unread' | 'read';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`notification-tabpanel-${index}`}
      aria-labelledby={`notification-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const Notifications: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { notifications, loading, unreadCount, markingAsRead, currentPage, lastPage, total } = useAppSelector(
    (state) => state.notifications
  );

  const [activeTab, setActiveTab] = useState(0);
  const [currentFilter, setCurrentFilter] = useState<NotificationFilter>('all');
  const [page, setPage] = useState(1);

  const filters: { value: NotificationFilter; label: string; icon: React.ReactNode }[] = [
    { value: 'all', label: 'Todas', icon: <AllInbox /> },
    { value: 'unread', label: 'Não lidas', icon: <Inbox /> },
    { value: 'read', label: 'Lidas', icon: <DoneAll /> },
  ];

  // Carregar notificações quando o filtro ou página mudar
  useEffect(() => {
    const loadNotifications = () => {
      dispatch(fetchNotifications({
        page,
        limit: 15,
        read_status: currentFilter
      }));
    };

    loadNotifications();
  }, [dispatch, currentFilter, page]);

  // Resetar página quando mudar de filtro
  useEffect(() => {
    setPage(1);
  }, [currentFilter]);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    setCurrentFilter(filters[newValue].value);
  };

  const handleNotificationClick = async (notification: Notification) => {
    // Marcar como lida se não estiver lida
    if (!notification.read_at) {
      await dispatch(markNotificationAsRead(notification.id));
    }

    // Navegar se houver link
    if (notification.link || notification.data.link) {
      const link = notification.link || notification.data.link;
      navigate(link as string);
    }
  };

  const handleMarkAllAsRead = async () => {
    if (unreadCount > 0) {
      await dispatch(markAllNotificationsAsRead());
    }
  };

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const formatNotificationType = (type: string) => {
    const types: Record<string, { label: string; color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' }> = {
      new_job_published: { label: 'Novo Projeto', color: 'primary' },
      first_connection: { label: 'Conexão', color: 'success' },
      complaint_reviewed: { label: 'Denúncia', color: 'warning' },
    };
    return types[type] || { label: 'Notificação', color: 'default' };
  };

  const formatTimeAgo = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffInMs = now.getTime() - date.getTime();
      const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
      const diffInDays = Math.floor(diffInHours / 24);

      if (diffInHours < 1) {
        return 'há poucos minutos';
      } else if (diffInHours < 24) {
        return `há ${diffInHours}h`;
      } else if (diffInDays < 7) {
        return `há ${diffInDays}d`;
      } else {
        return date.toLocaleDateString('pt-BR');
      }
    } catch {
      return 'há pouco tempo';
    }
  };

  const getFilteredNotifications = () => {
    if (currentFilter === 'all') return notifications;
    if (currentFilter === 'unread') return notifications.filter(n => !n.read_at);
    if (currentFilter === 'read') return notifications.filter(n => n.read_at);
    return notifications;
  };

  const filteredNotifications = getFilteredNotifications();
  const unreadNotifications = notifications.filter(n => !n.read_at);
  const readNotifications = notifications.filter(n => n.read_at);

  return (
    <DashboardLayout>
      <Box sx={{ maxWidth: '1000px', margin: '0 auto', p: 2 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate(-1)}
            sx={{
              color: '#004AAD',
              textTransform: 'none',
              fontSize: '16px',
              fontWeight: 500,
              padding: '8px 16px',
              mb: 2,
              '&:hover': {
                backgroundColor: '#E6EDF7',
              },
            }}
          >
            Voltar
          </Button>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <NotificationsIcon sx={{ fontSize: 32, color: '#004AAD' }} />
              <Typography variant="h4" sx={{ color: '#004AAD', fontWeight: 600 }}>
                Notificações
              </Typography>
            </Box>
            
            {unreadCount > 0 && (
              <Button
                startIcon={<MarkEmailRead />}
                onClick={handleMarkAllAsRead}
                disabled={markingAsRead}
                variant="outlined"
                sx={{
                  color: '#004AAD',
                  borderColor: '#004AAD',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#E6EDF7',
                    borderColor: '#004AAD',
                  },
                }}
              >
                Marcar todas como lidas
              </Button>
            )}
          </Box>

          <Typography variant="body1" sx={{ color: '#666', mb: 3 }}>
            Gerencie todas as suas notificações em um só lugar. Veja o que aconteceu recentemente na sua conta.
          </Typography>
        </Box>

        {/* Tabs de filtros */}
        <Paper sx={{ mb: 3, borderRadius: 2 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            sx={{
              '& .MuiTabs-indicator': {
                backgroundColor: '#004AAD',
              },
              px: 2,
              pt: 1,
            }}
          >
            {filters.map((filter, index) => (
              <Tab
                key={filter.value}
                icon={
                  <Badge
                    badgeContent={
                      filter.value === 'unread' ? unreadNotifications.length :
                      filter.value === 'read' ? readNotifications.length :
                      notifications.length
                    }
                    color="primary"
                    showZero={false}
                    max={99}
                  >
                    {filter.icon}
                  </Badge>
                }
                iconPosition="start"
                label={filter.label}
                sx={{
                  textTransform: 'none',
                  color: activeTab === index ? '#004AAD' : '#666',
                  fontWeight: activeTab === index ? 600 : 400,
                  '& .MuiTab-iconWrapper': {
                    marginRight: 1,
                  },
                }}
              />
            ))}
          </Tabs>
        </Paper>

        {/* Conteúdo das abas */}
        {filters.map((filter, index) => (
          <TabPanel key={filter.value} value={activeTab} index={index}>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress size={40} />
              </Box>
            ) : filteredNotifications.length === 0 ? (
              <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 2 }}>
                <NotificationsIcon sx={{ fontSize: 64, color: '#B0C7E6', mb: 2 }} />
                <Typography variant="h6" sx={{ color: '#666', mb: 1 }}>
                  {filter.value === 'unread' ? 'Nenhuma notificação não lida' :
                   filter.value === 'read' ? 'Nenhuma notificação lida' :
                   'Nenhuma notificação encontrada'}
                </Typography>
                <Typography variant="body2" sx={{ color: '#999' }}>
                  {filter.value === 'unread' ? 'Você está em dia com suas notificações!' :
                   filter.value === 'read' ? 'Você ainda não leu nenhuma notificação.' :
                   'Quando você tiver notificações, elas aparecerão aqui.'}
                </Typography>
              </Paper>
            ) : (
              <Stack spacing={1}>
                {filteredNotifications.map((notification) => {
                  const typeInfo = formatNotificationType(notification.data.type || notification.type);
                  const hasLink = notification.link || notification.data.link;

                  return (
                    <Paper
                      key={notification.id}
                      sx={{
                        p: 3,
                        cursor: hasLink ? 'pointer' : 'default',
                        backgroundColor: !notification.read_at ? '#F8F9FA' : 'white',
                        border: '1px solid',
                        borderColor: !notification.read_at ? '#B0C7E6' : '#E0E0E0',
                        borderRadius: 2,
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          backgroundColor: hasLink ? '#E3F2FD' : (!notification.read_at ? '#F8F9FA' : 'white'),
                          borderColor: '#004AAD',
                        },
                      }}
                      onClick={() => hasLink && handleNotificationClick(notification)}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <Box sx={{ flex: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Chip
                              label={typeInfo.label}
                              size="small"
                              color={typeInfo.color}
                              sx={{ fontSize: '0.75rem' }}
                            />
                            {!notification.read_at && (
                              <Box
                                sx={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  backgroundColor: '#1976d2',
                                }}
                              />
                            )}
                          </Box>
                          
                          <Typography
                            variant="h6"
                            sx={{
                              color: '#004AAD',
                              fontWeight: 600,
                              fontSize: '1rem',
                              mb: 1,
                            }}
                          >
                            {notification.data.title || notification.title}
                          </Typography>
                          
                          <Typography
                            variant="body1"
                            sx={{
                              color: '#333',
                              fontSize: '0.9rem',
                              lineHeight: 1.5,
                              mb: 1,
                            }}
                          >
                            {notification.data.message || notification.message}
                          </Typography>
                          
                          <Typography
                            variant="caption"
                            sx={{
                              color: '#999',
                              fontSize: '0.8rem',
                            }}
                          >
                            {formatTimeAgo(notification.created_at)}
                          </Typography>
                        </Box>
                        
                        {hasLink && (
                          <IconButton 
                            size="small" 
                            sx={{ 
                              color: '#004AAD',
                              '&:hover': {
                                backgroundColor: '#E6EDF7',
                              }
                            }}
                          >
                            <Launch fontSize="small" />
                          </IconButton>
                        )}
                      </Box>
                    </Paper>
                  );
                })}
              </Stack>
            )}

            {/* Paginação */}
            {!loading && filteredNotifications.length > 0 && lastPage > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={lastPage}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                  size="large"
                  showFirstButton
                  showLastButton
                />
              </Box>
            )}
          </TabPanel>
        ))}

        {/* Informações de estatísticas no rodapé */}
        {!loading && notifications.length > 0 && (
          <Paper sx={{ p: 2, mt: 3, backgroundColor: '#F8F9FA', borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ color: '#666' }}>
                Total de notificações: {total} | Não lidas: {unreadCount}
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                Página {currentPage} de {lastPage}
              </Typography>
            </Box>
          </Paper>
        )}
      </Box>
    </DashboardLayout>
  );
};

export default Notifications;
