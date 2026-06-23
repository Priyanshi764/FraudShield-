"""
Database models for APK analysis reports
Using MongoDB with pymongo
"""
from typing import Optional, List, Dict, Any
from datetime import datetime


class AnalysisReport:
    """Schema for APK analysis reports"""
    
    @staticmethod
    def create_report(
        app_name: str,
        package_name: str,
        risk_score: float,
        risk_level: str,
        threat_analysis: str,
        permissions: List[str],
        activities: List[str],
        mitre_techniques: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Create a standardized analysis report
        
        Args:
            app_name: Application name extracted from APK
            package_name: Package name of the APK
            risk_score: Calculated risk score (0-100)
            risk_level: Risk level (Low, Medium, High, Critical)
            threat_analysis: AI-generated threat analysis text
            permissions: List of dangerous permissions found
            activities: List of activities found in APK
            mitre_techniques: List of mapped MITRE techniques
            
        Returns:
            Dictionary with standardized report structure
        """
        return {
            "app_name": app_name,
            "package_name": package_name,
            "risk_score": risk_score,
            "risk_level": risk_level,
            "threat_analysis": threat_analysis,
            "permissions": permissions,
            "activities": activities,
            "mitre_techniques": mitre_techniques,
            "timestamp": datetime.utcnow().isoformat(),
            "created_at": datetime.utcnow(),
            "status": "completed"
        }
    
    @staticmethod
    def validate_report(report: Dict[str, Any]) -> bool:
        """
        Validate report structure
        
        Args:
            report: Report dictionary to validate
            
        Returns:
            True if valid, False otherwise
        """
        required_fields = [
            "app_name",
            "package_name", 
            "risk_score",
            "risk_level",
            "threat_analysis",
            "permissions",
            "activities",
            "mitre_techniques"
        ]
        
        return all(field in report for field in required_fields)
