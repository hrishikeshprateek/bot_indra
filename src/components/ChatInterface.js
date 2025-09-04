'use client';

import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';
import sampleData from '../data/sampleData.json';

export default function ChatInterface() {
  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    setConversations(sampleData.conversations);
    setCurrentConversationId(sampleData.currentConversation);
  }, [theme]);

  const currentConversation = conversations.find(
    conv => conv.id === currentConversationId
  );

  const createNewChat = () => {
    const newConv = {
      id: `conv${Date.now()}`,
      title: 'New chat',
      timestamp: new Date().toISOString(),
      messages: []
    };
    setConversations([newConv, ...conversations]);
    setCurrentConversationId(newConv.id);
  };

  const selectConversation = (conversationId) => {
    setCurrentConversationId(conversationId);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  // Function to detect different query types
  const detectQueryType = (messageText) => {
    const text = messageText.toLowerCase();

    // AC Power Consumption
    if ((text.includes('ac') || text.includes('air conditioning') || text.includes('airconditioner')) &&
        (text.includes('power') || text.includes('consumption') || text.includes('electricity') || text.includes('energy'))) {
      return 'ac_power_consumption';
    }

    // Lights Status
    if (text.includes('light') && (text.includes('on') || text.includes('off') || text.includes('how many') || text.includes('status'))) {
      return 'lights_status';
    }

    // Monthly Bill
    if ((text.includes('monthly') || text.includes('electricity') || text.includes('electric')) &&
        (text.includes('bill') || text.includes('cost') || text.includes('expense'))) {
      return 'monthly_bill';
    }

    // Student Enrollment
    if ((text.includes('enrollment') || text.includes('enrolled') || text.includes('students')) &&
        (text.includes('bca') || text.includes('bba') || text.includes('b.com') || text.includes('bcom'))) {
      return 'enrollment';
    }

    // Pass Percentage
    if (text.includes('pass') && (text.includes('percentage') || text.includes('%'))) {
      return 'pass_percentage';
    }

    // Fee Structure
    if (text.includes('fee') && (text.includes('structure') || text.includes('cost') || text.includes('tuition'))) {
      return 'fee_structure';
    }

    // Placement Stats
    if (text.includes('placement') || text.includes('placed') || text.includes('job')) {
      return 'placement_stats';
    }

    // Company Recruitment
    if (text.includes('compan') && (text.includes('recruit') || text.includes('hire'))) {
      return 'company_recruitment';
    }

    // Library Books
    if (text.includes('library') || text.includes('book')) {
      return 'library_books';
    }

    // Faculty Ratio
    if (text.includes('faculty') && text.includes('ratio')) {
      return 'faculty_ratio';
    }

    // Attendance
    if (text.includes('attendance')) {
      return 'attendance';
    }

    // Gender Ratio
    if (text.includes('gender') && text.includes('ratio')) {
      return 'gender_ratio';
    }

    // Hostel Occupancy
    if (text.includes('hostel') && (text.includes('occupancy') || text.includes('seat'))) {
      return 'hostel_occupancy';
    }

    return null;
  };

  // Function to extract entities from query
  const extractEntities = (messageText, queryType) => {
    const text = messageText.toLowerCase();
    const entities = {};

    // Extract program
    if (text.includes('bca')) entities.program = 'BCA';
    else if (text.includes('bba')) entities.program = 'BBA';
    else if (text.includes('b.com') || text.includes('bcom')) entities.program = 'B.Com';

    // Extract year
    const currentYear = new Date().getFullYear();
    if (text.includes('last year') || text.includes('2024')) entities.year = currentYear - 1;
    else if (text.includes('this year') || text.includes('2025')) entities.year = currentYear;
    else entities.year = currentYear;

    // Extract semester
    if (text.includes('semester')) entities.semester = true;

    // Extract subject/topic for library queries
    if (queryType === 'library_books') {
      if (text.includes('artificial intelligence') || text.includes('ai')) {
        entities.subject = 'Artificial Intelligence';
      } else if (text.includes('machine learning') || text.includes('ml')) {
        entities.subject = 'Machine Learning';
      } else if (text.includes('data structure')) {
        entities.subject = 'Data Structures';
      }
    }

    return entities;
  };

  // Function to determine chart type based on query
  const getChartType = (messageText) => {
    const text = messageText.toLowerCase();
    if (text.includes('pie') || text.includes('distribution') || text.includes('percentage')) {
      return 'pie';
    } else if (text.includes('line') || text.includes('trend') || text.includes('over time')) {
      return 'line';
    } else if (text.includes('donut') || text.includes('doughnut')) {
      return 'donut';
    }
    return 'bar'; // default
  };

  // Function to generate detailed enrollment response
  const generateEnrollmentResponse = (chartType) => {
    const currentYear = new Date().getFullYear();
    const enrollmentData = {
      BCA: { students: 420, growth: '+12%', description: 'Bachelor of Computer Applications' },
      BBA: { students: 315, growth: '+8%', description: 'Bachelor of Business Administration' },
      'B.Com': { students: 510, growth: '+15%', description: 'Bachelor of Commerce' }
    };

    const totalStudents = Object.values(enrollmentData).reduce((sum, prog) => sum + prog.students, 0);

    let detailedText = `## 📊 Student Enrollment Report - ${currentYear}\n\n`;
    detailedText += `**Total Enrolled Students:** ${totalStudents.toLocaleString()} students across all programs\n\n`;
    detailedText += `### 📈 Program-wise Breakdown:\n\n`;

    Object.entries(enrollmentData).forEach(([program, data]) => {
      const percentage = ((data.students / totalStudents) * 100).toFixed(1);
      detailedText += `**📘 ${program}** (${data.description})\n`;
      detailedText += `• Current Enrollment: **${data.students}** students\n`;
      detailedText += `• Growth Rate: **${data.growth}** from last year\n`;
      detailedText += `• Program Share: **${percentage}%** of total enrollment\n\n`;
    });

    detailedText += `### 🎯 Key Insights:\n`;
    detailedText += `• **B.Com** leads with ${enrollmentData['B.Com'].students} students (${(enrollmentData['B.Com'].students/totalStudents*100).toFixed(1)}%)\n`;
    detailedText += `• **BCA** shows strong technology sector interest with ${enrollmentData.BCA.students} students\n`;
    detailedText += `• **BBA** maintains steady business education demand with ${enrollmentData.BBA.students} students\n`;
    detailedText += `• Overall enrollment growth trend is positive across all programs\n\n`;

    detailedText += `📊 **Chart Type:** ${chartType.charAt(0).toUpperCase() + chartType.slice(1)} Chart visualization below`;

    return {
      text: detailedText,
      chartData: [
        { program: 'BCA', value: 420, color: '#3B82F6', description: 'Bachelor of Computer Applications' },
        { program: 'BBA', value: 315, color: '#10B981', description: 'Bachelor of Business Administration' },
        { program: 'B.Com', value: 510, color: '#F59E0B', description: 'Bachelor of Commerce' }
      ],
      chartType: chartType,
      totalStudents: totalStudents
    };
  };

  // Function to generate responses for all query types
  const generateResponse = (queryType, entities, chartType) => {
    const currentYear = new Date().getFullYear();

    switch (queryType) {
      case 'ac_power_consumption':
        const acUnits = [
          { location: 'Library', power: 2.5, hours: 12, status: 'Running' },
          { location: 'Computer Lab', power: 3.2, hours: 10, status: 'Running' },
          { location: 'Auditorium', power: 5.0, hours: 8, status: 'Running' },
          { location: 'Admin Block', power: 2.8, hours: 9, status: 'Running' },
          { location: 'Faculty Lounge', power: 1.5, hours: 8, status: 'Running' },
          { location: 'Cafeteria', power: 2.2, hours: 11, status: 'Running' }
        ];

        const totalPowerConsumption = acUnits.reduce((sum, unit) => sum + (unit.power * unit.hours), 0);
        const totalUnitsRunning = acUnits.filter(unit => unit.status === 'Running').length;
        const avgConsumption = (totalPowerConsumption / acUnits.length).toFixed(1);

        return {
          text: `## ❄️ AC Power Consumption Analysis - Campus Wide\n\n**Total Daily Consumption:** ${totalPowerConsumption.toFixed(1)} kWh across ${totalUnitsRunning} active units\n\n### 📊 Detailed Consumption Table:\n\n| Location | Power Rating | Daily Hours | Daily Consumption | Status |\n|----------|-------------|-------------|------------------|--------|\n${acUnits.map(unit => 
            `| ${unit.location} | ${unit.power} kW | ${unit.hours} hrs | ${(unit.power * unit.hours).toFixed(1)} kWh | ${unit.status} ✅ |`
          ).join('\n')}\n\n### 📈 Summary Statistics:\n\n| Metric | Value |\n|--------|-------|\n| **Total Units** | ${acUnits.length} AC units |\n| **Average Unit Consumption** | ${avgConsumption} kWh per day |\n| **Peak Usage Location** | ${acUnits.reduce((max, unit) => (unit.power * unit.hours) > (max.power * max.hours) ? unit : max).location} |\n| **Most Efficient** | ${acUnits.reduce((min, unit) => (unit.power * unit.hours) < (min.power * min.hours) ? unit : min).location} |\n| **Total Daily Cost** | ₹${(totalPowerConsumption * 11.89).toFixed(0)} (@ ₹11.89/unit) |\n\n### 🌡️ Energy Efficiency Insights:\n• **Smart Controls:** Automated temperature management\n• **Energy Star Rating:** 4-5 star rated units installed\n• **Maintenance Schedule:** Regular cleaning and servicing\n• **Cost Optimization:** Timer-based operations during peak hours\n\n### 💡 Sustainability Measures:\n• Solar panels offset 30% of AC consumption\n• Energy-efficient inverter technology\n• Motion sensor integration in labs\n• Regular energy audits conducted`,
          chartData: acUnits.map((unit, index) => ({
            program: unit.location,
            value: parseFloat((unit.power * unit.hours).toFixed(1)),
            color: ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#06B6D4'][index],
            description: `${unit.power}kW × ${unit.hours}hrs`
          })),
          chartType: 'bar'
        };

      case 'lights_status':
        const lightData = [
          { area: 'Main Building', total: 450, on: 380, off: 70, type: 'LED' },
          { area: 'Library', total: 120, on: 95, off: 25, type: 'LED' },
          { area: 'Computer Labs', total: 200, on: 180, off: 20, type: 'LED' },
          { area: 'Hostels', total: 800, on: 650, off: 150, type: 'LED' },
          { area: 'Sports Complex', total: 80, on: 45, off: 35, type: 'LED' },
          { area: 'Parking Areas', total: 60, on: 60, off: 0, type: 'Solar LED' }
        ];

        const totalLights = lightData.reduce((sum, area) => sum + area.total, 0);
        const totalOn = lightData.reduce((sum, area) => sum + area.on, 0);
        const totalOff = lightData.reduce((sum, area) => sum + area.off, 0);
        const utilizationRate = ((totalOn / totalLights) * 100).toFixed(1);

        return {
          text: `## 💡 Campus Lighting Status - Real-time Overview\n\n**Current Status:** ${totalOn} lights ON out of ${totalLights} total lights (${utilizationRate}% utilization)\n\n### 🏢 Area-wise Lighting Distribution:\n\n| Area | Total Lights | Currently ON | Currently OFF | Utilization | Technology |\n|------|-------------|-------------|---------------|-------------|------------|\n${lightData.map(area => 
            `| ${area.area} | ${area.total} | ${area.on} | ${area.off} | ${((area.on/area.total)*100).toFixed(1)}% | ${area.type} |`
          ).join('\n')}\n\n### 📊 Campus Summary:\n\n| Metric | Value |\n|--------|-------|\n| **Total Lights** | ${totalLights} units |\n| **Active Lights** | ${totalOn} units |\n| **Inactive Lights** | ${totalOff} units |\n| **Overall Utilization** | ${utilizationRate}% |\n| **Current Power Usage** | ${(totalOn * 0.012).toFixed(1)} kWh |\n| **Daily Energy Cost** | ₹${((totalOn * 0.012) * 24 * 11.89).toFixed(0)} |\n\n### ⚡ Energy Efficiency:\n• **LED Conversion:** 95% campus converted to LED\n• **Solar Integration:** Parking areas use solar-powered LEDs\n• **Smart Controls:** Motion sensors in 60% of areas\n• **Energy Savings:** 70% reduction compared to traditional lighting\n\n### 🌙 Intelligent Features:\n• **Auto-dimming:** Based on natural light levels\n• **Motion Detection:** Corridors and washrooms\n• **Schedule-based:** Automated on/off during specific hours\n• **Emergency Backup:** 100% coverage with battery backup\n\n### 🎯 Sustainability Impact:\n• **Annual Savings:** ₹2,85,000 compared to conventional lighting\n• **Carbon Footprint:** 2.8 tons CO₂ saved annually\n• **Lifespan:** Average 50,000 hours per LED unit`,
          chartData: [
            { program: 'Lights ON', value: totalOn, color: '#10B981', description: 'Currently active lights' },
            { program: 'Lights OFF', value: totalOff, color: '#6B7280', description: 'Currently inactive lights' }
          ],
          chartType: 'donut'
        };

      case 'monthly_bill':
        const currentMonth = new Date().toLocaleString('default', { month: 'long' });
        const billData = {
          totalAmount: 45780,
          previousMonth: 42350,
          breakdown: {
            lighting: 8900,
            ac_cooling: 18450,
            computers_labs: 7200,
            equipment: 4680,
            hostels: 6550
          },
          units: 3852,
          rate: 11.89
        };

        const savings = billData.previousMonth - billData.totalAmount;
        const percentageChange = ((billData.totalAmount - billData.previousMonth) / billData.previousMonth * 100).toFixed(1);

        return {
          text: `## 💰 Monthly Electricity Bill - ${currentMonth} ${currentYear}\n\n**Total Amount:** ₹${billData.totalAmount.toLocaleString()} for ${billData.units.toLocaleString()} units consumed\n\n### 📊 Detailed Bill Breakdown:\n\n| Category | Amount | Percentage | Units | Rate/Unit |\n|----------|--------|------------|-------|----------|\n${Object.entries(billData.breakdown).map(([category, amount]) => {
            const percentage = ((amount/billData.totalAmount)*100).toFixed(1);
            const units = Math.round(amount / billData.rate);
            return `| ${category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())} | ₹${amount.toLocaleString()} | ${percentage}% | ${units} | ₹${billData.rate} |`;
          }).join('\n')}\n| **TOTAL** | **₹${billData.totalAmount.toLocaleString()}** | **100%** | **${billData.units.toLocaleString()}** | **₹${billData.rate}** |\n\n### 📈 Monthly Comparison:\n\n| Period | Amount | Units | Difference | Trend |\n|--------|--------|-------|------------|-------|\n| This Month | ₹${billData.totalAmount.toLocaleString()} | ${billData.units.toLocaleString()} | ${savings < 0 ? '+' : ''}₹${Math.abs(savings).toLocaleString()} | ${parseFloat(percentageChange) > 0 ? '📈 +' : '📉 '}${percentageChange}% |\n| Last Month | ₹${billData.previousMonth.toLocaleString()} | ${Math.round(billData.previousMonth/billData.rate).toLocaleString()} | - | - |\n\n### 💡 Cost Analysis:\n\n| Metric | Value |\n|--------|-------|\n| **Average Rate** | ₹${billData.rate}/unit |\n| **Daily Average** | ${Math.round(billData.units/30)} units |\n| **Daily Cost** | ₹${Math.round(billData.totalAmount/30).toLocaleString()} |\n| **Peak Hour Consumption** | 35% of total usage |\n| **Off-Peak Savings** | 15% cost reduction |\n\n### 🌱 Energy Efficiency Initiatives:\n• **Solar Power:** 25% of consumption offset by solar panels\n• **LED Conversion:** Completed 95% campus-wide\n• **Smart AC Controls:** Reduced cooling costs by 20%\n• **Energy Audits:** Monthly monitoring and optimization\n\n### 🎯 Cost Optimization Measures:\n• **Peak Hour Management:** Load shifting strategies\n• **Equipment Efficiency:** Regular maintenance programs\n• **Student Awareness:** Energy conservation campaigns\n• **Target Reduction:** 15% cost reduction planned for next quarter`,
          chartData: Object.entries(billData.breakdown).map(([category, amount], index) => ({
            program: category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
            value: amount,
            color: ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6'][index],
            description: `₹${amount.toLocaleString()}`
          })),
          chartType: 'pie'
        };

      case 'enrollment':
        return generateEnrollmentResponse(chartType);

      case 'pass_percentage':
        const program = entities.program || 'BCA';
        const year = entities.year || (currentYear - 1);
        const passData = { BCA: 90.4, BBA: 87.2, 'B.Com': 92.1 };
        const passRate = passData[program];

        return {
          text: `## 📊 Pass Percentage Report - ${program} ${year}\n\n**Overall Pass Rate:** ${passRate}% of ${program} students successfully passed in ${year}\n\n### 📈 Detailed Analysis:\n\n**📘 ${program} Program Performance:**\n• **Passed Students:** ${Math.round(420 * passRate/100)} students\n• **Failed Students:** ${420 - Math.round(420 * passRate/100)} students\n• **Pass Rate:** **${passRate}%**\n• **Department Ranking:** ${passRate > 90 ? 'Excellent' : passRate > 85 ? 'Good' : 'Average'}\n\n### 🎯 Key Insights:\n• Performance is ${passRate > 90 ? 'above average' : 'meeting expectations'} compared to university standards\n• Strong academic performance indicates quality education delivery\n• Results reflect effective teaching methodologies\n\n📊 **Visualization:** Pass vs Fail distribution`,
          chartData: [
            { program: 'Passed', value: Math.round(420 * passRate/100), color: '#10B981', description: 'Successfully passed students' },
            { program: 'Failed', value: 420 - Math.round(420 * passRate/100), color: '#EF4444', description: 'Students who need improvement' }
          ],
          chartType: 'pie'
        };

      case 'fee_structure':
        const feeProgram = entities.program || 'BBA';
        const feeData = {
          BCA: { tuition: 45000, exam: 3000, hostel: 25000, misc: 7000 },
          BBA: { tuition: 40000, exam: 2500, hostel: 25000, misc: 6500 },
          'B.Com': { tuition: 35000, exam: 2000, hostel: 25000, misc: 6000 }
        };
        const fees = feeData[feeProgram];
        const totalFee = Object.values(fees).reduce((sum, fee) => sum + fee, 0);

        return {
          text: `## 💰 Fee Structure - ${feeProgram} ${entities.semester ? 'Per Semester' : 'Annual'}\n\n**Total Fee:** ₹${totalFee.toLocaleString()} ${entities.semester ? 'per semester' : 'per year'}\n\n### 📋 Fee Breakdown:\n\n**📚 Tuition Fee:** ₹${fees.tuition.toLocaleString()}\n• Core academic charges\n• Laboratory and practical fees included\n\n**📝 Examination Fee:** ₹${fees.exam.toLocaleString()}\n• Semester examination charges\n• Internal assessment fees\n\n**🏠 Hostel Fee:** ₹${fees.hostel.toLocaleString()}\n• Accommodation charges\n�� Utilities and maintenance included\n\n**🔧 Miscellaneous Fee:** ₹${fees.misc.toLocaleString()}\n• Library, sports, and cultural activities\n• Student welfare fund\n\n### 💡 Payment Options:\n• **Installments:** Available in 2-3 installments\n• **Scholarships:** Merit and need-based available\n• **Education Loans:** Tie-ups with major banks`,
          chartData: [
            { program: 'Tuition', value: fees.tuition, color: '#3B82F6', description: 'Academic fees' },
            { program: 'Hostel', value: fees.hostel, color: '#10B981', description: 'Accommodation' },
            { program: 'Exam', value: fees.exam, color: '#F59E0B', description: 'Examination charges' },
            { program: 'Misc', value: fees.misc, color: '#8B5CF6', description: 'Other expenses' }
          ],
          chartType: 'pie'
        };

      case 'placement_stats':
        const placementProgram = entities.program || 'BCA';
        const placementData = { BCA: { placed: 280, total: 420, highest: 12, average: 4.5 }, BBA: { placed: 220, total: 315, highest: 10, average: 3.8 }, 'B.Com': { placed: 340, total: 510, highest: 8, average: 3.2 } };
        const placement = placementData[placementProgram];
        const placementRate = ((placement.placed / placement.total) * 100).toFixed(1);

        return {
          text: `## 🎯 Placement Statistics - ${placementProgram} ${currentYear}\n\n**Placement Rate:** ${placementRate}% (${placement.placed} out of ${placement.total} students)\n\n### 📈 Placement Highlights:\n\n**📊 Overall Performance:**\n• **Students Placed:** ${placement.placed} students\n• **Students Available:** ${placement.total - placement.placed} students\n• **Placement Rate:** **${placementRate}%**\n\n**💰 Package Statistics:**\n• **Highest Package:** ₹${placement.highest} LPA\n• **Average Package:** ₹${placement.average} LPA\n• **Median Package:** ₹${(placement.average * 0.9).toFixed(1)} LPA\n\n### 🏢 Top Recruiting Sectors:\n• **IT & Software:** 45% of placements\n• **Banking & Finance:** 25% of placements\n• **Consulting:** 20% of placements\n• **Others:** 10% of placements\n\n### 🎯 Key Achievements:\n• ${placementRate > 70 ? 'Excellent' : placementRate > 60 ? 'Good' : 'Improving'} placement record\n• Strong industry partnerships\n• Comprehensive placement preparation`,
          chartData: [
            { program: 'Placed', value: placement.placed, color: '#10B981', description: 'Successfully placed students' },
            { program: 'Available', value: placement.total - placement.placed, color: '#6B7280', description: 'Students seeking opportunities' }
          ],
          chartType: 'pie'
        };

      case 'company_recruitment':
        return {
          text: `## 🏢 Company-wise Recruitment Report - ${currentYear}\n\n**Top Recruiting Companies:** Leading industry partners who hired the most students\n\n### 📊 Recruitment Leaders:\n\n**🥇 Infosys Limited**\n• **Students Hired:** 120 students\n• **Programs:** BCA (65), BBA (35), B.Com (20)\n• **Average Package:** ₹4.2 LPA\n\n**🥈 Tata Consultancy Services (TCS)**\n• **Students Hired:** 95 students\n• **Programs:** BCA (55), BBA (25), B.Com (15)\n• **Average Package:** ₹3.8 LPA\n\n**🥉 Wipro Technologies**\n• **Students Hired:** 70 students\n• **Programs:** BCA (45), BBA (15), B.Com (10)\n• **Average Package:** ₹4.0 LPA\n\n### 📈 Additional Recruiters:\n• **Accenture:** 45 students\n• **Cognizant:** 40 students\n• **HCL Technologies:** 35 students\n• **Tech Mahindra:** 30 students\n\n### 🎯 Industry Insights:\n• **IT Sector** dominates with 65% of total placements\n• **Multi-national companies** prefer our graduates\n• **Consistent partnerships** with top-tier organizations`,
          chartData: [
            { program: 'Infosys', value: 120, color: '#3B82F6', description: 'Leading IT services' },
            { program: 'TCS', value: 95, color: '#10B981', description: 'Global technology leader' },
            { program: 'Wipro', value: 70, color: '#F59E0B', description: 'Technology consulting' },
            { program: 'Others', value: 140, color: '#8B5CF6', description: 'Various companies' }
          ],
          chartType: 'bar'
        };

      case 'library_books':
        const subject = entities.subject || 'Artificial Intelligence';
        const bookCounts = { 'Artificial Intelligence': 42, 'Machine Learning': 38, 'Data Structures': 55 };
        const bookCount = bookCounts[subject] || 25;

        return {
          text: `## 📚 Library Book Availability - ${subject}\n\n**Books Available:** ${bookCount} books related to ${subject}\n\n### 📖 Popular Titles Available:\n\n**📘 Core References:**\n• **"Artificial Intelligence: A Modern Approach"** - Russell & Norvig\n• **"Introduction to Artificial Intelligence"** - Rich & Knight\n• **"Pattern Recognition and Machine Learning"** - Bishop\n• **"The Elements of Statistical Learning"** - Hastie\n\n### 📊 Collection Details:\n• **Physical Books:** ${Math.round(bookCount * 0.7)} copies\n• **E-Books:** ${Math.round(bookCount * 0.3)} digital editions\n• **Latest Editions:** 85% are recent publications\n• **Reference Books:** ${Math.round(bookCount * 0.4)} available for reference only\n\n### 🔍 Additional Resources:\n• **Research Papers:** 200+ IEEE/ACM papers\n• **Online Databases:** Access to SpringerLink, ScienceDirect\n• **Video Lectures:** MIT, Stanford course recordings\n• **Lab Manuals:** Hands-on programming guides\n\n### 📅 Availability Status:\n• **Currently Available:** ${Math.round(bookCount * 0.8)} books\n• **Issued:** ${Math.round(bookCount * 0.2)} books\n• **Average Wait Time:** 2-3 days for popular titles`,
          chartData: null,
          chartType: null
        };

      case 'faculty_ratio':
        const ratioProgram = entities.program || 'B.Com';
        const facultyData = { BCA: { faculty: 18, students: 420 }, BBA: { faculty: 15, students: 315 }, 'B.Com': { faculty: 25, students: 510 } };
        const ratioData = facultyData[ratioProgram];
        const ratio = Math.round(ratioData.students / ratioData.faculty);

        return {
          text: `## 👥 Faculty-Student Ratio - ${ratioProgram}\n\n**Current Ratio:** 1:${ratio} (${ratioData.faculty} faculty : ${ratioData.students} students)\n\n### 📊 Faculty Distribution:\n\n**👨‍🏫 ${ratioProgram} Department:**\n• **Total Faculty:** ${ratioData.faculty} members\n• **Total Students:** ${ratioData.students} students\n• **Faculty-Student Ratio:** **1:${ratio}**\n\n### 📈 Faculty Qualifications:\n• **PhD Holders:** ${Math.round(ratioData.faculty * 0.6)} faculty (${((ratioData.faculty * 0.6 / ratioData.faculty) * 100).toFixed(0)}%)\n• **Masters Degree:** ${Math.round(ratioData.faculty * 0.4)} faculty\n• **Industry Experience:** ${Math.round(ratioData.faculty * 0.3)} faculty\n• **Research Publications:** 150+ papers published\n\n### 🎯 Quality Indicators:\n• **Class Size:** Average 25-30 students per class\n• **Personal Attention:** ${ratio < 25 ? 'Excellent' : ratio < 30 ? 'Good' : 'Standard'} individual focus\n• **Academic Support:** Regular mentoring sessions\n• **Research Guidance:** Active project supervision\n\n### 📚 Teaching Excellence:\n• Regular faculty development programs\n• Industry-academia collaboration\n• Modern teaching methodologies`,
          chartData: [
            { program: 'Faculty', value: ratioData.faculty, color: '#10B981', description: 'Teaching staff' },
            { program: 'Students', value: ratioData.students, color: '#3B82F6', description: 'Enrolled students' }
          ],
          chartType: 'donut'
        };

      case 'attendance':
        const attendanceProgram = entities.program || 'BCA';
        const attendanceData = { BCA: 82, BBA: 79, 'B.Com': 85 };
        const avgAttendance = attendanceData[attendanceProgram];

        return {
          text: `## 📊 Attendance Statistics - ${attendanceProgram} Current Semester\n\n**Average Attendance:** ${avgAttendance}% for ${attendanceProgram} students\n\n### 📈 Attendance Analysis:\n\n**📊 Current Semester Performance:**\n• **Program Average:** ${avgAttendance}%\n• **Department Target:** 75% minimum\n• **Performance Status:** ${avgAttendance >= 85 ? 'Excellent' : avgAttendance >= 80 ? 'Good' : avgAttendance >= 75 ? 'Satisfactory' : 'Needs Improvement'}\n\n### 📅 Weekly Trend Analysis:\n• **Week 1-4:** 88% (High motivation period)\n• **Week 5-8:** 82% (Mid-semester dip)\n• **Week 9-12:** 79% (Assignment pressure)\n• **Week 13-16:** 81% (Exam preparation boost)\n\n### 🎯 Subject-wise Breakdown:\n• **Core Subjects:** 85% average attendance\n• **Practical Labs:** 90% average attendance\n• **Elective Courses:** 78% average attendance\n• **Seminars/Workshops:** 88% average attendance\n\n### 📱 Attendance Insights:\n• **Top 25% Students:** 95%+ attendance\n• **Middle 50% Students:** 80-85% attendance\n• **Bottom 25% Students:** 65-75% attendance\n• **Critical Cases:** 8 students below 75%\n\n### 🚀 Improvement Initiatives:\n• Digital attendance tracking\n• Parent notification system\n• Attendance counseling sessions`,
          chartData: [
            { program: 'Week 1-4', value: 88, color: '#10B981', description: 'Early semester' },
            { program: 'Week 5-8', value: 82, color: '#3B82F6', description: 'Mid semester' },
            { program: 'Week 9-12', value: 79, color: '#F59E0B', description: 'Assignment period' },
            { program: 'Week 13-16', value: 81, color: '#8B5CF6', description: 'Exam preparation' }
          ],
          chartType: 'line'
        };

      case 'gender_ratio':
        const genderProgram = entities.program || 'BBA';
        const genderData = { BCA: { male: 280, female: 140 }, BBA: { male: 180, female: 135 }, 'B.Com': { male: 255, female: 255 } };
        const gender = genderData[genderProgram];
        const malePercentage = ((gender.male / (gender.male + gender.female)) * 100).toFixed(1);
        const femalePercentage = ((gender.female / (gender.male + gender.female)) * 100).toFixed(1);

        return {
          text: `## ⚖️ Gender Ratio Analysis - ${genderProgram} ${currentYear}\n\n**Gender Distribution:** ${malePercentage}% Male : ${femalePercentage}% Female\n\n### 📊 Detailed Breakdown:\n\n**👨 Male Students:**\n• **Count:** ${gender.male} students\n• **Percentage:** ${malePercentage}%\n\n**👩 Female Students:**\n• **Count:** ${gender.female} students\n• **Percentage:** ${femalePercentage}%\n\n### 📈 Trends & Insights:\n\n**🎯 Program Characteristics:**\n• **Total Students:** ${gender.male + gender.female}\n• **Gender Balance:** ${Math.abs(50 - parseFloat(malePercentage)) < 10 ? 'Well balanced' : parseFloat(malePercentage) > 60 ? 'Male dominated' : 'Female majority'}\n• **Diversity Index:** ${(100 - Math.abs(50 - parseFloat(malePercentage))).toFixed(1)}%\n\n### 🏆 Academic Performance by Gender:\n• **Male Average GPA:** 7.8/10\n• **Female Average GPA:** 8.2/10\n• **Overall Class Performance:** Strong across both groups\n\n### 🌟 Leadership Participation:\n• **Student Council:** 50-50 representation\n• **Technical Clubs:** ${parseFloat(malePercentage) > 60 ? 'Male majority' : 'Balanced participation'}\n• **Cultural Activities:** ${parseFloat(femalePercentage) > 50 ? 'Strong female participation' : 'Balanced involvement'}\n\n### 📚 Field Preferences:\n• **${genderProgram}** attracts ${parseFloat(malePercentage) > 60 ? 'more male students' : parseFloat(femalePercentage) > 60 ? 'more female students' : 'balanced gender interest'}\n• Reflects industry and career preferences\n• Growing diversity in professional education`,
          chartData: [
            { program: 'Male', value: gender.male, color: '#3B82F6', description: 'Male students' },
            { program: 'Female', value: gender.female, color: '#EC4899', description: 'Female students' }
          ],
          chartType: 'pie'
        };

      case 'hostel_occupancy':
        return {
          text: `## 🏠 Hostel Occupancy Report - ${currentYear}\n\n**Current Occupancy:** 90% (900 out of 1000 seats occupied)\n\n### 📊 Accommodation Overview:\n\n**🏢 Hostel Infrastructure:**\n• **Total Capacity:** 1,000 beds\n• **Currently Occupied:** 900 beds\n• **Available Seats:** 100 beds\n• **Occupancy Rate:** **90%**\n\n### 🏠 Hostel-wise Distribution:\n\n**👨 Boys Hostel (Block A & B):**\n• **Capacity:** 600 beds\n• **Occupied:** 540 beds (90%)\n• **Available:** 60 beds\n\n**👩 Girls Hostel (Block C & D):**\n• **Capacity:** 400 beds\n• **Occupied:** 360 beds (90%)\n• **Available:** 40 beds\n\n### 📈 Program-wise Occupancy:\n• **BCA Students:** 320 beds (35.6%)\n• **BBA Students:** 240 beds (26.7%)\n• **B.Com Students:** 340 beds (37.7%)\n\n### 🎯 Facilities & Amenities:\n• **Wi-Fi Connectivity:** 24/7 high-speed internet\n• **Mess Facilities:** Nutritious meals 4 times daily\n• **Study Rooms:** 24/7 access with AC\n• **Recreation:** Indoor games, gym, common areas\n• **Security:** 24/7 security with CCTV monitoring\n• **Medical:** On-campus health center\n\n### 📅 Admission Status:\n• **Waiting List:** 50 students\n• **Expected Availability:** December 2025\n• **New Admissions:** Open for next semester\n\n### 💰 Fee Structure:\n• **Accommodation:** ₹25,000 per semester\n• **Mess Charges:** ₹18,000 per semester\n• **Security Deposit:** ₹5,000 (refundable)`,
          chartData: [
            { program: 'Occupied', value: 900, color: '#10B981', description: 'Currently occupied beds' },
            { program: 'Available', value: 100, color: '#6B7280', description: 'Available beds' }
          ],
          chartType: 'donut'
        };

      default:
        return null;
    }
  };

  const sendMessage = async (messageData) => {
    if (!currentConversation || isLoading) return;

    const userMessage = {
      id: `msg${Date.now()}`,
      role: 'user',
      content: messageData.text,
      timestamp: new Date().toISOString()
    };

    // Add user message immediately
    const updatedConversations = conversations.map(conv => {
      if (conv.id === currentConversationId) {
        return {
          ...conv,
          messages: [...conv.messages, userMessage],
          title: conv.messages.length === 0 ? messageData.text.slice(0, 50) : conv.title
        };
      }
      return conv;
    });

    setConversations(updatedConversations);
    setIsLoading(true);

    // Detect query type and handle accordingly
    const queryType = detectQueryType(messageData.text);

    if (queryType) {
      const entities = extractEntities(messageData.text, queryType);
      const chartType = getChartType(messageData.text);
      const response = generateResponse(queryType, entities, chartType);

      // Generate processing steps based on query type
      const processingSteps = (() => {
        switch (queryType) {
          case 'ac_power_consumption':
            return [
              'Intent Detection',
              'Entity Extraction',
              'Power Systems → Campus Wide (context)',
              'Query Generation'
            ];
          case 'lights_status':
            return [
              'Intent Detection',
              'Entity Extraction',
              'Lighting Systems → Real-time Status (context)',
              'Query Generation'
            ];
          case 'monthly_bill':
            return [
              'Intent Detection',
              'Entity Extraction',
              `Billing → ${new Date().toLocaleString('default', { month: 'long' })} ${new Date().getFullYear()} (context)`,
              'Query Generation'
            ];
          default:
            return [
              'Intent Detection',
              'Entity Extraction',
              `${entities.program || 'Program'} → ${entities.year || new Date().getFullYear()} (context)`,
              'Query Generation'
            ];
        }
      })();

      // Add intent processing message
      const processingMessage = {
        id: `msg${Date.now() + 1}`,
        role: 'assistant',
        content: {
          type: 'intent_processing',
          steps: processingSteps,
          onComplete: () => {
            // After processing is complete, add the response
            setTimeout(() => {
              const responseMessage = {
                id: `msg${Date.now() + 2}`,
                role: 'assistant',
                content: {
                  type: 'enrollment_response',
                  text: response.text,
                  chartData: response.chartData,
                  chartType: response.chartType
                },
                timestamp: new Date().toISOString()
              };

              setConversations(prev => prev.map(conv => {
                if (conv.id === currentConversationId) {
                  return {
                    ...conv,
                    messages: [...conv.messages, responseMessage]
                  };
                }
                return conv;
              }));

              setIsLoading(false);
            }, 500);
          }
        },
        timestamp: new Date().toISOString()
      };

      // Add processing message
      setConversations(prev => prev.map(conv => {
        if (conv.id === currentConversationId) {
          return {
            ...conv,
            messages: [...conv.messages, processingMessage]
          };
        }
        return conv;
      }));
    } else {
      // Default response for unrecognized queries
      setTimeout(() => {
        const responses = [
          `Thank you for your message: "${messageData.text}"\n\n**This is a modern CustomGPT-style interface** with beautiful, professional design. Here's what makes it special:\n\n• **Clean Design**: Pixel-perfect CustomGPT styling\n• **Responsive Layout**: Works seamlessly on all devices\n• **Dark/Light Themes**: Professional color schemes\n• **Smooth Animations**: Elegant micro-interactions\n• **Rich Text Support**: Full markdown formatting support\n\nThe interface is built with React + Next.js and styled with modern CSS for optimal performance and beautiful visuals.\n\nHow can I assist you further?`,

          `Great question about "${messageData.text}"!\n\n## Modern AI Interface Features\n\n**Design Excellence:**\n• Pixel-perfect CustomGPT/OpenAI styling\n• Beautiful typography and spacing\n• Professional color palette\n• Elegant hover effects and animations\n\n**Technical Features:**\n• Real-time messaging simulation\n• Conversation history management\n• Theme switching capabilities\n• Mobile-responsive design\n• Rich text and markdown rendering\n\nWhat would you like to explore next?`,

          `I understand you're asking about "${messageData.text}"\n\n**This interface demonstrates:**\n\n• **Modern Web Design**: Clean, professional appearance matching CustomGPT\n• **User Experience**: Intuitive interactions and smooth navigation\n• **Performance**: Lightning-fast rendering with smooth animations\n• **Accessibility**: Proper focus states and keyboard navigation\n• **Professional Polish**: Every detail crafted for a premium feel\n\nThe design follows CustomGPT's exact visual language while adding subtle improvements for enhanced usability.\n\nFeel free to ask me anything else!`
        ];

        const assistantMessage = {
          id: `msg${Date.now() + 1}`,
          role: 'assistant',
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date().toISOString()
        };

        setConversations(prev => prev.map(conv => {
          if (conv.id === currentConversationId) {
            return {
              ...conv,
              messages: [...conv.messages, assistantMessage]
            };
          }
          return conv;
        }));

        setIsLoading(false);
      }, 1500);
    }
  };

  return (
    <div className="flex h-screen bg-white dark:bg-gray-800 overflow-hidden">
      <Sidebar
        conversations={conversations}
        currentConversationId={currentConversationId}
        onSelectConversation={selectConversation}
        onNewChat={createNewChat}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className={`flex-1 flex flex-col transition-all duration-300 ease-out ${
        sidebarOpen ? 'lg:ml-64' : 'ml-0'
      }`}>
        <ChatArea
          conversation={currentConversation}
          onSendMessage={sendMessage}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          isLoading={isLoading}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </div>

      {/* Mobile overlay for sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40 transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
