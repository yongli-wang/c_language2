package com.cl.entity.view;

import com.cl.entity.ForumReportEntity;

import com.baomidou.mybatisplus.annotation.TableName;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;
import java.math.BigDecimal;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 论坛举报
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
@TableName("forum_report")
public class ForumReportView  extends ForumReportEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public ForumReportView(){
	}
 
 	public ForumReportView(ForumReportEntity forumReportEntity){
 	try {
			BeanUtils.copyProperties(forumReportEntity,this);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
