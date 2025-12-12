import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Onboarding.css';

const AccountOnboarding = () => {
  const { t } = useTranslation();
  
  // Sample data - in a real app, this would come from an API
  const initialAccounts = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@example.com',
      phone: '(555) 123-4567',
      scholar: 'Novya High School',
      registrationDate: '2024-01-15',
      status: 'pending',
      type: 'student'
    },
    {
      id: 2,
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      phone: '(555) 987-6543',
      scholar: 'Novya Elementary',
      registrationDate: '2024-01-14',
      status: 'pending',
      type: 'parent'
    },
    {
      id: 3,
      name: 'Robert Johnson',
      email: 'robert.j@example.com',
      phone: '(555) 456-7890',
      scholar: 'Novya Middle School',
      registrationDate: '2024-01-13',
      status: 'approved',
      type: 'student'
    },
    {
      id: 4,
      name: 'Emily Wilson',
      email: 'emily.wilson@example.com',
      phone: '(555) 234-5678',
      scholar: 'Novya High School',
      registrationDate: '2024-01-12',
      status: 'rejected',
      type: 'parent'
    },
    {
      id: 5,
      name: 'Michael Brown',
      email: 'michael.b@example.com',
      phone: '(555) 345-6789',
      scholar: 'Novya Academy',
      registrationDate: '2024-01-11',
      status: 'pending',
      type: 'student'
    },
    {
      id: 6,
      name: 'Sarah Davis',
      email: 'sarah.d@example.com',
      phone: '(555) 456-7891',
      scholar: 'Novya Elementary',
      registrationDate: '2024-01-10',
      status: 'pending',
      type: 'parent'
    },
    {
      id: 7,
      name: 'David Miller',
      email: 'david.m@example.com',
      phone: '(555) 567-8901',
      scholar: 'Novya High School',
      registrationDate: '2024-01-09',
      status: 'approved',
      type: 'student'
    },
    {
      id: 8,
      name: 'Lisa Taylor',
      email: 'lisa.t@example.com',
      phone: '(555) 678-9012',
      scholar: 'Novya Middle School',
      registrationDate: '2024-01-08',
      status: 'pending',
      type: 'parent'
    },
    {
      id: 9,
      name: 'Thomas Anderson',
      email: 'thomas.a@example.com',
      phone: '(555) 789-0123',
      scholar: 'Novya Academy',
      registrationDate: '2024-01-07',
      status: 'pending',
      type: 'student'
    },
    {
      id: 10,
      name: 'Jessica Clark',
      email: 'jessica.c@example.com',
      phone: '(555) 890-1234',
      scholar: 'Novya High School',
      registrationDate: '2024-01-06',
      status: 'approved',
      type: 'parent'
    }
  ];

  const [accounts, setAccounts] = useState(initialAccounts);
  const [filteredAccounts, setFilteredAccounts] = useState(initialAccounts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedAccounts, setSelectedAccounts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [accountsPerPage, setAccountsPerPage] = useState(5);

  // Stats calculation
  const pendingCount = accounts.filter(acc => acc.status === 'pending').length;
  const approvedCount = accounts.filter(acc => acc.status === 'approved').length;
  const rejectedCount = accounts.filter(acc => acc.status === 'rejected').length;
  const studentCount = accounts.filter(acc => acc.type === 'student').length;
  const parentCount = accounts.filter(acc => acc.type === 'parent').length;

  // Filter accounts based on search, type, and status
  useEffect(() => {
    let result = accounts;
    
    if (searchTerm) {
      result = result.filter(account => 
        account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        account.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        account.scholar.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedType !== 'all') {
      result = result.filter(account => account.type === selectedType);
    }
    
    if (selectedStatus !== 'all') {
      result = result.filter(account => account.status === selectedStatus);
    }
    
    setFilteredAccounts(result);
    setCurrentPage(1); // Reset to first page when filters change
  }, [searchTerm, selectedType, selectedStatus, accounts]);

  // Handle account approval
  const handleApprove = (id) => {
    setAccounts(accounts.map(account => 
      account.id === id ? { ...account, status: 'approved' } : account
    ));
    setSelectedAccounts(selectedAccounts.filter(accId => accId !== id));
  };

  // Handle account rejection
  const handleReject = (id) => {
    setAccounts(accounts.map(account => 
      account.id === id ? { ...account, status: 'rejected' } : account
    ));
    setSelectedAccounts(selectedAccounts.filter(accId => accId !== id));
  };

  // Handle bulk approval
  const handleBulkApprove = () => {
    setAccounts(accounts.map(account => 
      selectedAccounts.includes(account.id) ? { ...account, status: 'approved' } : account
    ));
    setSelectedAccounts([]);
  };

  // Handle bulk rejection
  const handleBulkReject = () => {
    setAccounts(accounts.map(account => 
      selectedAccounts.includes(account.id) ? { ...account, status: 'rejected' } : account
    ));
    setSelectedAccounts([]);
  };

  // Toggle select all accounts on current page
  const toggleSelectAll = () => {
    const currentPageAccountIds = currentAccounts.map(account => account.id);
    
    if (selectedAccounts.length === currentPageAccountIds.length) {
      // Deselect all
      setSelectedAccounts([]);
    } else {
      // Select all on current page
      setSelectedAccounts([...new Set([...selectedAccounts, ...currentPageAccountIds])]);
    }
  };

  // Toggle individual account selection
  const toggleAccountSelection = (id) => {
    if (selectedAccounts.includes(id)) {
      setSelectedAccounts(selectedAccounts.filter(accountId => accountId !== id));
    } else {
      setSelectedAccounts([...selectedAccounts, id]);
    }
  };

  // Pagination logic
  const indexOfLastAccount = currentPage * accountsPerPage;
  const indexOfFirstAccount = indexOfLastAccount - accountsPerPage;
  const currentAccounts = filteredAccounts.slice(indexOfFirstAccount, indexOfLastAccount);
  const totalPages = Math.ceil(filteredAccounts.length / accountsPerPage);

  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Get status badge class
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'approved': return 'status-badge status-approved';
      case 'rejected': return 'status-badge status-rejected';
      case 'pending': return 'status-badge status-pending';
      default: return 'status-badge';
    }
  };

  // Get status display text
  const getStatusText = (status) => {
    switch (status) {
      case 'approved': return t('accountOnboarding.actions.approved');
      case 'rejected': return t('accountOnboarding.actions.rejected');
      case 'pending': return t('accountOnboarding.filters.pending');
      default: return status;
    }
  };

  return (
    <div className="account-onboarding">
      <header className="page-header">
        <h1>{t('accountOnboarding.title')}</h1>
        <p>{t('accountOnboarding.subtitle')}</p>
      </header>

      <div className="stats-container">
        <div className="stat-card stat-pending">
          <h3>{t('accountOnboarding.stats.pending')}</h3>
          <p className="stat-count">{pendingCount}</p>
        </div>
        <div className="stat-card stat-approved">
          <h3>{t('accountOnboarding.stats.approved')}</h3>
          <p className="stat-count">{approvedCount}</p>
        </div>
        <div className="stat-card stat-rejected">
          <h3>{t('accountOnboarding.stats.rejected')}</h3>
          <p className="stat-count">{rejectedCount}</p>
        </div>
        <div className="stat-card stat-total">
          <h3>{t('accountOnboarding.stats.totalAccounts')}</h3>
          <p className="stat-count">{accounts.length}</p>
          <div className="stat-sub">
            <span className="student-count">{studentCount} {t('accountOnboarding.stats.students')}</span>
            <span className="parent-count">{parentCount} {t('accountOnboarding.stats.parents')}</span>
          </div>
        </div>
      </div>

      <div className="controls-container">
        <div className="search-box">
          <i className="search-icon">🔍</i>
          <input
            type="text"
            placeholder={t('accountOnboarding.search.placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-controls">
          <div className="filter-group">
            <label>{t('accountOnboarding.filters.type')}:</label>
            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="all">{t('accountOnboarding.filters.allTypes')}</option>
              <option value="student">{t('accountOnboarding.filters.student')}</option>
              <option value="parent">{t('accountOnboarding.filters.parent')}</option>
            </select>
          </div>
          
          <div className="filter-group">
            <label>{t('accountOnboarding.filters.status')}:</label>
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="all">{t('accountOnboarding.filters.allStatus')}</option>
              <option value="pending">{t('accountOnboarding.filters.pending')}</option>
              <option value="approved">{t('accountOnboarding.filters.approved')}</option>
              <option value="rejected">{t('accountOnboarding.filters.rejected')}</option>
            </select>
          </div>
          
          <div className="show-entries">
            <label>{t('accountOnboarding.filters.show')}:</label>
            <select 
              value={accountsPerPage}
              onChange={(e) => setAccountsPerPage(Number(e.target.value))}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
          </div>
        </div>
      </div>

      {selectedAccounts.length > 0 && (
        <div className="bulk-actions">
          <span>{selectedAccounts.length} {t('accountOnboarding.bulkActions.selected')}</span>
          <button className="btn-approve" onClick={handleBulkApprove}>
            {t('accountOnboarding.bulkActions.approve')}
          </button>
          <button className="btn-reject" onClick={handleBulkReject}>
            {t('accountOnboarding.bulkActions.reject')}
          </button>
        </div>
      )}

      <div className="table-container">
        <div className="table-header">
          <div className="table-row">
            <div className="table-cell select-cell">
              <input 
                type="checkbox" 
                checked={currentAccounts.length > 0 && selectedAccounts.length === currentAccounts.length}
                onChange={toggleSelectAll}
              />
            </div>
            <div className="table-cell name-cell">{t('accountOnboarding.table.nameRole')}</div>
            <div className="table-cell contact-cell">{t('accountOnboarding.table.contactInfo')}</div>
            <div className="table-cell scholar-cell">{t('accountOnboarding.table.school')}</div>
            <div className="table-cell date-cell">{t('accountOnboarding.table.registrationDate')}</div>
            <div className="table-cell status-cell">{t('accountOnboarding.table.status')}</div>
            <div className="table-cell actions-cell">{t('accountOnboarding.table.actions')}</div>
          </div>
        </div>
        
        <div className="table-body">
          {currentAccounts.length > 0 ? (
            currentAccounts.map(account => (
              <div className="table-row" key={account.id}>
                <div className="table-cell select-cell">
                  <input 
                    type="checkbox" 
                    checked={selectedAccounts.includes(account.id)}
                    onChange={() => toggleAccountSelection(account.id)}
                  />
                </div>
                <div className="table-cell name-cell">
                  <div className="account-name">{account.name}</div>
                  <div className="account-role">{account.type === 'student' ? t('accountOnboarding.filters.student') : t('accountOnboarding.filters.parent')}</div>
                </div>
                <div className="table-cell contact-cell">
                  <div className="account-email">{account.email}</div>
                  <div className="account-phone">{account.phone}</div>
                </div>
                <div className="table-cell scholar-cell">
                  <div className="account-scholar">{account.scholar}</div>
                </div>
                <div className="table-cell date-cell">
                  {formatDate(account.registrationDate)}
                </div>
                <div className="table-cell status-cell">
                  <span className={getStatusBadgeClass(account.status)}>
                    {getStatusText(account.status)}
                  </span>
                </div>
                <div className="table-cell actions-cell">
                  {account.status === 'pending' && (
                    <div className="action-buttons">
                      <button 
                        className="btn-action btn-approve"
                        onClick={() => handleApprove(account.id)}
                      >
                        {t('accountOnboarding.actions.approve')}
                      </button>
                      <button 
                        className="btn-action btn-reject"
                        onClick={() => handleReject(account.id)}
                      >
                        {t('accountOnboarding.actions.reject')}
                      </button>
                    </div>
                  )}
                  {account.status === 'approved' && (
                    <span className="action-text">{t('accountOnboarding.actions.approved')}</span>
                  )}
                  {account.status === 'rejected' && (
                    <span className="action-text">{t('accountOnboarding.actions.rejected')}</span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>{t('accountOnboarding.messages.noResults')}</p>
            </div>
          )}
        </div>
      </div>

      <div className="pagination-container">
        <div className="pagination-info">
          {t('accountOnboarding.pagination.showing')} {indexOfFirstAccount + 1} {t('accountOnboarding.pagination.to')} {Math.min(indexOfLastAccount, filteredAccounts.length)} {t('accountOnboarding.pagination.of')} {filteredAccounts.length} {t('accountOnboarding.pagination.accounts')}
        </div>
        
        <div className="pagination-controls">
          <button 
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            {t('accountOnboarding.pagination.previous')}
          </button>
          
          <div className="page-numbers">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(page => {
                // Show first, last, current, and pages around current
                if (totalPages <= 7) return true;
                if (page === 1 || page === totalPages) return true;
                if (page >= currentPage - 1 && page <= currentPage + 1) return true;
                return false;
              })
              .map((page, index, array) => {
                // Add ellipsis for skipped pages
                if (index > 0 && page - array[index - 1] > 1) {
                  return (
                    <React.Fragment key={`ellipsis-${page}`}>
                      <span className="ellipsis">...</span>
                      <button
                        className={`page-btn ${currentPage === page ? 'active' : ''}`}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  );
                }
                return (
                  <button
                    key={page}
                    className={`page-btn ${currentPage === page ? 'active' : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                );
              })}
          </div>
          
          <button 
            className="pagination-btn"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            {t('accountOnboarding.pagination.next')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountOnboarding;